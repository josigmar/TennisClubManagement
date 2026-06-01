<?php

namespace App\Controllers;
use App\Models\ReservaModel;
use App\Models\PistaModel;

class BookingController extends BaseController
{
    // GET: READ ALL BOOKINGS (Leer todas las reservas)
    public function index()
    {
        $userId = $this->request->getGet('userId');
        $rol = $this->request->getGet('rol');

        if (!$userId || !$rol) {
            return $this->response->setStatusCode(400)->setJSON(['error' => 'Faltan parámetros de identidad']);
        }

        // LÓGICA DE AUTO-VENCIMIENTO DE RESERVAS
        $db = \Config\Database::connect();
        $db->table('reservas')
           ->where('estado_reserva', 'activa')
           ->where("TIMESTAMP(fecha, hora_fin) < NOW()", null, false)
           ->update(['estado_reserva' => 'vencida']);

        $bookingModel = new ReservaModel();

        $bookingModel->select('reservas.*, pistas.nombre_pista, usuarios.nombre, usuarios.apellido_1');
        $bookingModel->join('pistas', 'pistas.id_pista = reservas.id_pista', 'left');
        $bookingModel->join('usuarios', 'usuarios.id_usuario = reservas.id_usuario', 'left');

        $bookingModel->orderBy('reservas.fecha', 'ASC');
        $bookingModel->orderBy('reservas.hora_inicio', 'ASC');

        if ($rol === 'admin') {
            $bookings = $bookingModel->findAll();
        } else {
            $bookings = $bookingModel->where('reservas.id_usuario', $userId)->findAll();
        }
        
        return $this->response->setStatusCode(200)->setJSON($bookings);
    }


    // GET: READ ALL COURTS
    public function getCourts()
    {
        $pistaModel = new PistaModel();
        $courts = $pistaModel->findAll();
        return $this->response->setStatusCode(200)->setJSON($courts);
    }


    // POST: CREATE BOOKING (Crear con validación de solapamiento)
    public function create()
    {
        $requestData = $this->request->getJSON();
        
        if (!$requestData || !isset($requestData->userId) || !isset($requestData->courtId) || !isset($requestData->date) || !isset($requestData->startTime) || !isset($requestData->endTime) || !isset($requestData->actionUserId) || !isset($requestData->rol)) {
            return $this->response->setStatusCode(400)->setJSON(['error' => 'Faltan datos obligatorios de la reserva']);
        }

        if ($requestData->rol !== 'admin' && $requestData->userId != $requestData->actionUserId) {
            return $this->response->setStatusCode(403)->setJSON(['error' => 'No tienes permiso para crear reservas a nombre de otro usuario']);
        }

        if ($requestData->date < date('Y-m-d')) {
            return $this->response->setStatusCode(400)->setJSON(['error' => 'No se puede reservar en fechas pasadas']);
        }

        $bookingModel = new ReservaModel();

        // VALIDACIÓN ANTI-DUPLICADOS (CREACIÓN)
        $conflict = $bookingModel->where('id_pista', $requestData->courtId)
                                 ->where('fecha', $requestData->date)
                                 ->where('estado_reserva', 'activa')
                                 ->where('hora_inicio <', $requestData->endTime)
                                 ->where('hora_fin >', $requestData->startTime)
                                 ->first();

        if ($conflict) {
            $horaInicio = date('H:i', strtotime($conflict['hora_inicio']));
            $horaFin = date('H:i', strtotime($conflict['hora_fin']));
            
            return $this->response->setStatusCode(400)->setJSON([
                'error' => "No se pudo reservar. La pista está ocupada desde las {$horaInicio} hasta las {$horaFin}."
            ]);
        }

        $bookingData = [
            'id_usuario'     => $requestData->userId, 
            'id_pista'       => $requestData->courtId,
            'fecha'          => $requestData->date,
            'hora_inicio'    => $requestData->startTime,
            'hora_fin'       => $requestData->endTime,
            'estado_reserva' => 'activa' 
        ];

        if ($bookingModel->insert($bookingData)) {
            return $this->response->setStatusCode(201)->setJSON(['message' => 'Reserva creada con éxito']);
        }

        return $this->response->setStatusCode(500)->setJSON(['error' => 'Error interno al guardar la reserva']);
    }


    // PUT: UPDATE BOOKING (Modificar con validación de solapamiento)
    public function update($id = null)
    {
        $requestData = $this->request->getJSON();

        if (!$requestData || !isset($requestData->actionUserId) || !isset($requestData->rol)) {
             return $this->response->setStatusCode(400)->setJSON(['error' => 'Datos de identidad insuficientes']);
        }

        $bookingModel = new ReservaModel();
        $reservaExistente = $bookingModel->find($id);

        if (!$reservaExistente) {
             return $this->response->setStatusCode(404)->setJSON(['error' => 'Reserva no encontrada']);
        }

        if ($requestData->rol !== 'admin' && $reservaExistente['id_usuario'] != $requestData->actionUserId) {
            return $this->response->setStatusCode(403)->setJSON(['error' => 'No tienes permiso para modificar esta reserva']);
        }
        
        $checkCourt = isset($requestData->courtId)   ? $requestData->courtId   : $reservaExistente['id_pista'];
        $checkDate  = isset($requestData->date)      ? $requestData->date      : $reservaExistente['fecha'];
        $checkStart = isset($requestData->startTime) ? $requestData->startTime : $reservaExistente['hora_inicio'];
        $checkEnd   = isset($requestData->endTime)   ? $requestData->endTime   : $reservaExistente['hora_fin'];

        if ($checkDate < date('Y-m-d')) {
            return $this->response->setStatusCode(400)->setJSON(['error' => 'No se puede actualizar a una fecha pasada']);
        }

        // VALIDACIÓN ANTI-DUPLICADOS (EDICIÓN)
        $conflict = $bookingModel->where('id_pista', $checkCourt)
                                 ->where('fecha', $checkDate)
                                 ->where('estado_reserva', 'activa')
                                 ->where('id_reserva !=', $id) 
                                 ->where('hora_inicio <', $checkEnd)
                                 ->where('hora_fin >', $checkStart)
                                 ->first();

        if ($conflict) {
            $horaInicio = date('H:i', strtotime($conflict['hora_inicio']));
            $horaFin = date('H:i', strtotime($conflict['hora_fin']));

            return $this->response->setStatusCode(400)->setJSON([
                'error' => "No se pueden guardar los cambios. La pista está ocupada desde las {$horaInicio} hasta las {$horaFin}."
            ]);
        }

        $updateData = [];
        if (isset($requestData->userId) && $requestData->rol === 'admin') $updateData['id_usuario'] = $requestData->userId;
        if (isset($requestData->courtId))   $updateData['id_pista'] = $requestData->courtId;
        if (isset($requestData->date))      $updateData['fecha'] = $requestData->date;
        if (isset($requestData->startTime)) $updateData['hora_inicio'] = $requestData->startTime;
        if (isset($requestData->endTime))   $updateData['hora_fin'] = $requestData->endTime;
        if (isset($requestData->status))    $updateData['estado_reserva'] = $requestData->status;
        
        if ($bookingModel->update($id, $updateData)) {
            return $this->response->setStatusCode(200)->setJSON(['message' => 'Reserva modificada correctamente']);
        }
        
        return $this->response->setStatusCode(500)->setJSON(['error' => 'Error al modificar la reserva']);
    }


    // PUT: CHANGE BOOKING STATUS TO CANCELLED
    public function cancel($id = null)
    {
        $requestData = $this->request->getJSON();

        if (!$requestData || !isset($requestData->actionUserId) || !isset($requestData->rol)) {
            return $this->response->setStatusCode(400)->setJSON(['error' => 'Datos de identidad insuficientes para cancelar']);
        }

        if (!$id) {
            return $this->response->setStatusCode(400)->setJSON(['error' => 'ID de reserva no proporcionado.']);
        }

        $bookingModel = new ReservaModel();
        
        $reservaExistente = $bookingModel->find($id);
        if (!$reservaExistente) {
            return $this->response->setStatusCode(404)->setJSON(['error' => 'Reserva no encontrada']);
        }

        if ($requestData->rol !== 'admin' && $reservaExistente['id_usuario'] != $requestData->actionUserId) {
            return $this->response->setStatusCode(403)->setJSON(['error' => 'No tienes permiso para cancelar esta reserva']);
        }

        $updateData = [
            'estado_reserva' => 'cancelada' 
        ];

        if ($bookingModel->update($id, $updateData)) {
            return $this->response->setStatusCode(200)->setJSON(['message' => 'Reserva cancelada correctamente']);
        }

        return $this->response->setStatusCode(500)->setJSON(['error' => 'Error interno al intentar cancelar la reserva.']);
    }


    // DELETE: DELETE BOOKING (Soft Delete)
    public function delete($id = null)
    {
        $requestData = $this->request->getJSON();

        if (!$requestData || !isset($requestData->actionUserId) || !isset($requestData->rol)) {
            return $this->response->setStatusCode(400)->setJSON(['error' => 'Datos de identidad insuficientes']);
        }

        $bookingModel = new ReservaModel();
        $reservaExistente = $bookingModel->find($id);

        if (!$reservaExistente) {
             return $this->response->setStatusCode(404)->setJSON(['error' => 'Reserva no encontrada']);
        }

        if ($requestData->rol !== 'admin' && $reservaExistente['id_usuario'] != $requestData->actionUserId) {
            return $this->response->setStatusCode(403)->setJSON(['error' => 'No tienes permiso para eliminar esta reserva']);
        }

        if ($bookingModel->delete($id)) {
            return $this->response->setStatusCode(200)->setJSON(['message' => 'Reserva eliminada correctamente']);
        }
        
        return $this->response->setStatusCode(500)->setJSON(['error' => 'No se pudo eliminar la reserva']);
    }


    // GET: PISTAS DISPONIBLES EN TIEMPO REAL (Público para Offcanvas)
    public function getAvailableCourtsNow()
    {
        $fecha = $this->request->getGet('fecha');
        $hora_inicio = $this->request->getGet('hora_inicio');

        if (!$fecha || !$hora_inicio) {
            return $this->response->setStatusCode(400)->setJSON(['error' => 'Falta fecha u hora']);
        }

        $db = \Config\Database::connect();
        
        $sql = "SELECT * FROM pistas 
                WHERE superficie != 'inactiva' 
                AND id_pista NOT IN (
                    SELECT id_pista FROM reservas 
                    WHERE fecha = ? 
                    AND hora_inicio = ? 
                    AND estado_reserva != 'cancelada'
                )";
                
        $query = $db->query($sql, [$fecha, $hora_inicio]);

        return $this->response->setStatusCode(200)->setJSON($query->getResultArray());
    }
}