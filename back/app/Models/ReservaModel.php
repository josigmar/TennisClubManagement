<?php

namespace App\Models;
use CodeIgniter\Model;

class ReservaModel extends Model
{
    // 1. DATABASE TARGETING (Apuntando a la base de datos)
    protected $table = 'reservas';
    protected $primaryKey = 'id_reserva';

    
    // 2. CORE CONFIGURATION (Configuración Base)
    protected $useAutoIncrement = true;
    protected $returnType = 'array';


    // 3. SECURITY & SOFT DELETES (Seguridad y Borrados Lógicos)
    protected $useSoftDeletes = true;


    // 4. MASS ASSIGNMENT PROTECTION (Protección de Asignación Masiva)
    protected $allowedFields = [
        'id_usuario', 'id_pista', 'fecha', 'hora_inicio', 'hora_fin', 'estado_reserva'
    ];


    // 5. TIMESTAMPS AUTOMATION (Automatización de Fechas)
    protected $useTimestamps = true;
    protected $createdField  = 'created_at';
    protected $updatedField  = 'updated_at';
    protected $deletedField  = 'deleted_at';
}