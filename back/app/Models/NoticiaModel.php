<?php

namespace App\Models;
use CodeIgniter\Model;

class NoticiaModel extends Model
{
    // 1. DATABASE TARGETING (Apuntando a la base de datos)
    protected $table = 'noticias';
    protected $primaryKey = 'id_noticia';
    

    // 2. CORE CONFIGURATION (Configuración Base)
    protected $useAutoIncrement = true;
    protected $returnType = 'array';


    // 3. SECURITY & SOFT DELETES (Seguridad y Borrados Lógicos)
    protected $useSoftDeletes = false;


    // 4. MASS ASSIGNMENT PROTECTION (Protección de Asignación Masiva)
    protected $allowedFields = [
        'titulo', 'cuerpo', 'imagen', 'fecha'
    ];


    // 5. TIMESTAMPS AUTOMATION (Automatización de Fechas)
    protected $useTimestamps = false;
}