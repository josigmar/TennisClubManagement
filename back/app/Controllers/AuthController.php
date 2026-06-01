<?php

namespace App\Controllers;
use Throwable;

class AuthController extends BaseController
{
    // 1. LOGIN METHOD (MÉTODO DE INICIO DE SESIÓN)
    public function login()
    {
        try {
            $requestData = $this->request->getJSON();

            if (empty($requestData->email) || empty($requestData->password)) {
                return $this->response->setStatusCode(400)->setJSON(['error' => 'Faltan credenciales']);
            }

            $userModel = new \App\Models\UsuarioModel(); 
            $currentUser = $userModel->where('email', $requestData->email)->first();

            if (!$currentUser) {
                return $this->response->setStatusCode(401)->setJSON(['error' => 'El correo electrónico o la contraseña no son válidos']);
            }

            $hashedPassword = $currentUser['password'];

            if (!password_verify($requestData->password, $hashedPassword)) {
                return $this->response->setStatusCode(401)->setJSON(['error' => 'El correo electrónico o la contraseña no son válidos']);
            }

            return $this->response->setStatusCode(200)->setJSON([
                'status'  => 'success',
                'message' => 'Login correcto',
                'user'    => [
                    'id'    => $currentUser['id_usuario'],
                    'email' => $currentUser['email'],
                    'name'  => $currentUser['nombre'],
                    'role'  => $currentUser['rol']
                ]
            ]);

        } catch (Throwable $e) {
            return $this->response->setStatusCode(500)->setJSON([
                'error'            => 'Error crítico en el código del Backend',
                'internal_message' => $e->getMessage()
            ]);
        }
    }


    // 2. REGISTER METHOD (MÉTODO DE REGISTRO)
    public function register()
    {
        $requestData = $this->request->getJSON();

        if ($requestData) {
            
            // Validación reCAPTCHA
            $recaptchaToken = $requestData->recaptchaToken ?? null;

            if (!$recaptchaToken) {
                return $this->response->setStatusCode(400)->setJSON([
                    'error' => 'Por favor, completa la verificación de seguridad reCAPTCHA.'
                ]);
            }

            $httpClient = \Config\Services::curlrequest();
            
            try {
                $googleResponse = $httpClient->post('https://www.google.com/recaptcha/api/siteverify', [
                    'form_params' => [
                        'secret'   => env('RECAPTCHA_SECRET_KEY'),
                        'response' => $recaptchaToken
                    ]
                ]);

                $verificationResult = json_decode($googleResponse->getBody(), true);

                if (!isset($verificationResult['success']) || !$verificationResult['success']) {
                    return $this->response->setStatusCode(400)->setJSON([
                        'error' => 'La validación de seguridad ha fallado. Inténtalo de nuevo.'
                    ]);
                }

            } catch (\Exception $e) {
                return $this->response->setStatusCode(500)->setJSON([
                    'error' => 'Error al conectar con el servidor de seguridad de Google.'
                ]);
            }

            $userData = (array) $requestData;
            unset($userData['recaptchaToken']);

            $userData['password'] = password_hash($requestData->password, PASSWORD_BCRYPT);
            $userData['rol'] = 'user'; 

            $userModel = new \App\Models\UsuarioModel();

            try {
                if ($userModel->insert($userData)) {
                    return $this->response->setStatusCode(201)->setJSON([
                        'message' => '¡Usuario registrado correctamente!'
                    ]);
                } else {
                    return $this->response->setStatusCode(400)->setJSON([
                        'error' => $userModel->errors()
                    ]);
                }
            } catch (\CodeIgniter\Database\Exceptions\DatabaseException $e) {
                return $this->response->setStatusCode(409)->setJSON([
                    'error' => 'El correo electrónico o el NIF ya están registrados en el sistema.'
                ]);
            }            
        }

        return $this->response->setStatusCode(400)->setJSON([
            'error' => 'Datos de registro no válidos o vacíos.'
        ]);
    }
}