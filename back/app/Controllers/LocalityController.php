<?php

namespace App\Controllers;
use App\Models\PoblacionModel;
use Throwable;

class LocalityController extends BaseController
{
    // GET: LISTAR POBLACIONES
    public function index()
    {
        try {
            $populationModel = new PoblacionModel();
            $populations = $populationModel->orderBy('nombre', 'ASC')->findAll();
            
            return $this->response->setStatusCode(200)->setJSON($populations);

        } catch (Throwable $th) {
            return $this->response->setStatusCode(500)->setJSON([
                'error'          => 'Error interno al obtener el catálogo de poblaciones',
                'internal_error' => $th->getMessage()
            ]);
        }
    }
}