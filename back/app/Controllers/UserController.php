<?php

namespace App\Controllers;
use App\Models\UsuarioModel;
use App\Models\ReservaModel;

class UserController extends BaseController
{
    // GET: LISTAR USUARIOS
    public function index()
    {
        $userId = $this->request->getGet('userId');
        $rol = $this->request->getGet('rol');

        if (!$userId || !$rol) {
            return $this->response->setStatusCode(400)->setJSON(['error' => 'Faltan parámetros de identidad']);
        }

        $userModel = new UsuarioModel();

        if ($rol === 'admin') {
            $users = $userModel->select('usuarios.*, poblaciones.nombre as poblacion, poblaciones.cp, poblaciones.provincia')
                               ->join('poblaciones', 'poblaciones.id_poblacion = usuarios.id_poblacion', 'left')
                               ->findAll();
        } else {
            $users = $userModel->select('usuarios.*, poblaciones.nombre as poblacion, poblaciones.cp, poblaciones.provincia')
                               ->join('poblaciones', 'poblaciones.id_poblacion = usuarios.id_poblacion', 'left')
                               ->where('usuarios.id_usuario', $userId)
                               ->findAll();
        }

        return $this->response->setStatusCode(200)->setJSON($users);
    }


    // PUT: ACTUALIZAR PERFIL (Admin o User)
    public function update($id = null)
    {
        $requestData = $this->request->getJSON();

        if (!$requestData || !isset($requestData->actionUserId) || !isset($requestData->rol)) {
            return $this->response->setStatusCode(400)->setJSON(['error' => 'Datos de identidad insuficientes']);
        }

        $userModel = new UsuarioModel();
        $existingUser = $userModel->find($id);

        if (!$existingUser) {
            return $this->response->setStatusCode(404)->setJSON(['error' => 'Usuario no encontrado']);
        }

        if ($requestData->rol !== 'admin' && $existingUser['id_usuario'] != $requestData->actionUserId) {
            return $this->response->setStatusCode(403)->setJSON(['error' => 'No tienes permiso para modificar este perfil']);
        }

        $updateData = [];
        $allowedFields = ['nombre', 'apellido_1', 'apellido_2', 'direccion', 'id_poblacion', 'telefono', 'nif', 'iban', 'fecha_nacimiento', 'genero', 'nivel_tenis', 'email'];
        
        foreach ($allowedFields as $field) {
            if (isset($requestData->$field)) {
                $updateData[$field] = $requestData->$field;
            }
        }

        if (!empty($requestData->password)) {
            $updateData['password'] = password_hash($requestData->password, PASSWORD_BCRYPT);
        }

        if ($requestData->rol === 'admin' && isset($requestData->rol_nuevo)) {
            $updateData['rol'] = $requestData->rol_nuevo;
        }

        if ($userModel->update($id, $updateData)) {
            return $this->response->setStatusCode(200)->setJSON(['message' => 'Usuario actualizado correctamente']);
        }
        
        return $this->response->setStatusCode(500)->setJSON(['error' => 'Error interno al actualizar el perfil']);
    }


    // DELETE: ELIMINAR USUARIO Y CANCELAR SUS RESERVAS
    public function delete($id = null)
    {
        $requestData = $this->request->getJSON();

        if (!$requestData || !isset($requestData->actionUserId) || !isset($requestData->rol)) {
            return $this->response->setStatusCode(400)->setJSON(['error' => 'Datos de identidad insuficientes']);
        }

        $userModel = new UsuarioModel();
        $existingUser = $userModel->find($id);

        if (!$existingUser) {
             return $this->response->setStatusCode(404)->setJSON(['error' => 'Usuario no encontrado']);
        }

        if ($requestData->rol !== 'admin' && $existingUser['id_usuario'] != $requestData->actionUserId) {
            return $this->response->setStatusCode(403)->setJSON(['error' => 'No tienes permiso para eliminar esta cuenta']);
        }
        
        if ($userModel->delete($id)) {
            
            $reservaModel = new ReservaModel();
            $today = date('Y-m-d');
            
            $reservaModel->where('id_usuario', $id)
                         ->where('fecha >=', $today)
                         ->set(['estado_reserva' => 'cancelada'])
                         ->update();

            return $this->response->setStatusCode(200)->setJSON([
                'message' => 'Cuenta de usuario eliminada correctamente y reservas futuras canceladas.'
            ]);
        }
        
        return $this->response->setStatusCode(500)->setJSON(['error' => 'Error interno al eliminar el usuario']);
    }
}