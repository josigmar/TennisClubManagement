<?php

namespace App\Controllers;
use App\Models\NoticiaModel;

class NewsController extends BaseController
{
    // GET: LISTAR NOTICIAS (Público)
    public function index()
    {
        $noticiaModel = new NoticiaModel();
        $noticias = $noticiaModel->orderBy('fecha', 'DESC')->findAll();
        
        return $this->response->setStatusCode(200)->setJSON($noticias);
    }


    // POST: CREAR NOTICIA (Solo Admin)
    public function create()
    {
        $requestData = $this->request->getJSON();

        if (!$requestData || !isset($requestData->rol) || $requestData->rol !== 'admin') {
            return $this->response->setStatusCode(403)->setJSON(['error' => 'No autorizado']);
        }

        if (empty($requestData->titulo) || empty($requestData->cuerpo)) {
            return $this->response->setStatusCode(400)->setJSON(['error' => 'Faltan datos obligatorios (título o cuerpo)']);
        }

        $noticiaModel = new NoticiaModel();
        
        $noticiaData = [
            'titulo' => $requestData->titulo,
            'cuerpo' => $requestData->cuerpo
        ];

        if (isset($requestData->imagen) && !empty($requestData->imagen)) {
            $noticiaData['imagen'] = $requestData->imagen;
        }

        if ($noticiaModel->insert($noticiaData)) {
            return $this->response->setStatusCode(201)->setJSON(['message' => 'Entrada creada correctamente']);
        }
        
        return $this->response->setStatusCode(500)->setJSON(['error' => 'Error al crear la entrada']);
    }


    // PUT: ACTUALIZAR NOTICIA (Solo Admin)
    public function update($id = null)
    {
        $requestData = $this->request->getJSON();

        if (!$requestData || !isset($requestData->rol) || $requestData->rol !== 'admin') {
            return $this->response->setStatusCode(403)->setJSON(['error' => 'No autorizado']);
        }

        $noticiaModel = new NoticiaModel();
        
        if (!$noticiaModel->find($id)) {
            return $this->response->setStatusCode(404)->setJSON(['error' => 'Entrada no encontrada']);
        }

        $updateData = [];
        if (isset($requestData->titulo)) $updateData['titulo'] = $requestData->titulo;
        if (isset($requestData->cuerpo)) $updateData['cuerpo'] = $requestData->cuerpo;
        if (isset($requestData->imagen)) $updateData['imagen'] = $requestData->imagen;

        if ($noticiaModel->update($id, $updateData)) {
            return $this->response->setStatusCode(200)->setJSON(['message' => 'Entrada actualizada correctamente']);
        }
        
        return $this->response->setStatusCode(500)->setJSON(['error' => 'Error al actualizar la entrada']);
    }


    // DELETE: ELIMINAR NOTICIA (Solo Admin)
    public function delete($id = null)
    {
        $requestData = $this->request->getJSON();

        if (!$requestData || !isset($requestData->rol) || $requestData->rol !== 'admin') {
            return $this->response->setStatusCode(403)->setJSON(['error' => 'No autorizado']);
        }

        $noticiaModel = new NoticiaModel();
        
        if ($noticiaModel->delete($id)) {
            return $this->response->setStatusCode(200)->setJSON(['message' => 'Entrada eliminada correctamente']);
        }
        
        return $this->response->setStatusCode(500)->setJSON(['error' => 'Error al eliminar la entrada']);
    }
}