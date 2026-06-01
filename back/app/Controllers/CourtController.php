<?php

namespace App\Controllers;
use App\Models\PistaModel;

class CourtController extends BaseController
{
    // GET: LISTAR PISTAS (Solo Admin)
    public function index()
    {
        $rol = $this->request->getGet('rol'); 

        if (!$rol || $rol !== 'admin') {
            return $this->response->setStatusCode(403)->setJSON(['error' => 'No autorizado']);
        }

        $pistaModel = new PistaModel();
        return $this->response->setStatusCode(200)->setJSON($pistaModel->findAll());
    }


    // POST: CREAR PISTA (Solo Admin)
    public function create()
    {
        $requestData = $this->request->getJSON();

        if (!$requestData || !isset($requestData->rol) || $requestData->rol !== 'admin') {
            return $this->response->setStatusCode(403)->setJSON(['error' => 'No autorizado']);
        }

        if (empty($requestData->nombre_pista) || empty($requestData->superficie)) {
            return $this->response->setStatusCode(400)->setJSON(['error' => 'Faltan datos obligatorios']);
        }

        $pistaModel = new PistaModel();
        
        $pistaData = [
            'nombre_pista' => $requestData->nombre_pista,
            'superficie'   => $requestData->superficie
        ];

        if ($pistaModel->insert($pistaData)) {
            return $this->response->setStatusCode(201)->setJSON(['message' => 'Pista creada correctamente']);
        }
        
        return $this->response->setStatusCode(500)->setJSON(['error' => 'Error al crear la pista']);
    }


    // PUT: ACTUALIZAR PISTA (Solo Admin)
    public function update($id = null)
    {
        $requestData = $this->request->getJSON();

        if (!$requestData || !isset($requestData->rol) || $requestData->rol !== 'admin') {
            return $this->response->setStatusCode(403)->setJSON(['error' => 'No autorizado']);
        }

        $pistaModel = new PistaModel();
        
        if (!$pistaModel->find($id)) {
            return $this->response->setStatusCode(404)->setJSON(['error' => 'Pista no encontrada']);
        }

        $updateData = [];
        if (isset($requestData->nombre_pista)) $updateData['nombre_pista'] = $requestData->nombre_pista;
        if (isset($requestData->superficie))   $updateData['superficie'] = $requestData->superficie;

        if ($pistaModel->update($id, $updateData)) {
            return $this->response->setStatusCode(200)->setJSON(['message' => 'Pista actualizada correctamente']);
        }
        
        return $this->response->setStatusCode(500)->setJSON(['error' => 'Error al actualizar la pista']);
    }


    // DELETE: ELIMINAR PISTA (Solo Admin)
    public function delete($id = null)
    {
        $requestData = $this->request->getJSON();

        if (!$requestData || !isset($requestData->rol) || $requestData->rol !== 'admin') {
            return $this->response->setStatusCode(403)->setJSON(['error' => 'No autorizado']);
        }

        $pistaModel = new PistaModel();
        
        if ($pistaModel->delete($id)) {
            return $this->response->setStatusCode(200)->setJSON(['message' => 'Pista eliminada correctamente']);
        }
        
        return $this->response->setStatusCode(500)->setJSON(['error' => 'Error al eliminar la pista']);
    }
}