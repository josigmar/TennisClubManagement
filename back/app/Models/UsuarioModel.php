<?php

namespace App\Models;
use CodeIgniter\Model;

class UsuarioModel extends Model
{
    // 1. DATABASE TARGETING (Apuntando a la base de datos)
    protected $table = 'usuarios';
    protected $primaryKey = 'id_usuario';
    

    // 2. CORE CONFIGURATION (Configuración Base)
    protected $useAutoIncrement = true;
    protected $returnType = 'array';


    // 3. SECURITY & SOFT DELETES (Seguridad y Borrados Lógicos)
    protected $useSoftDeletes = true;


    // 4. MASS ASSIGNMENT PROTECTION (Protección de Asignación Masiva)
    protected $allowedFields = [
        'rol', 'nombre', 'apellido_1', 'apellido_2', 'direccion', 'id_poblacion', 'telefono', 'nif', 'iban', 'fecha_nacimiento', 'genero', 'nivel_tenis', 'email', 'password', 'acepta_privacidad', 'fecha_aceptacion'
    ];


    // 5. TIMESTAMPS AUTOMATION (Automatización de Fechas)
    protected $useTimestamps = true;
    protected $createdField  = 'created_at';
    protected $updatedField  = 'updated_at';
    protected $deletedField  = 'deleted_at';


    // 6. CUSTOM METHODS (Métodos Personalizados)
    public function verifyCredentials($email, $password)
    {
        $userRecord = $this->where('email', $email)->first();

        if ($userRecord && password_verify($password, $userRecord['password'])) {
            return $userRecord;
        }
        
        return null;
    }
}