<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */

// ====================================================================
// RUTAS CATCH-ALL PARA CORS PREFLIGHT (Peticiones OPTIONS de Angular)
// ====================================================================
$routes->options('(:any)', static function () {
    return service('response')->setStatusCode(200);
});

// ====================================================================
// API ROUTES GROUP (Agrupamos todas las rutas bajo el prefijo 'api/')
// ====================================================================
$routes->group('api', function ($routes) {

    // AUTHENTICATION
    $routes->post('login', 'AuthController::login');
    $routes->post('register', 'AuthController::register');

    // USER MANAGEMENT
    $routes->get('users', 'UserController::index');
    $routes->put('users/(:num)', 'UserController::update/$1');
    $routes->delete('users/(:num)', 'UserController::delete/$1');

    // BOOKINGS CRUD
    $routes->get('bookings', 'BookingController::index');
    $routes->post('bookings', 'BookingController::create');
    $routes->put('bookings/(:num)', 'BookingController::update/$1');
    $routes->put('bookings/cancel/(:num)', 'BookingController::cancel/$1');
    $routes->delete('bookings/(:num)', 'BookingController::delete/$1');
    
    // COURT CRUD
    $routes->get('courts', 'CourtController::index');
    $routes->post('courts', 'CourtController::create');
    $routes->put('courts/(:num)', 'CourtController::update/$1');
    $routes->delete('courts/(:num)', 'CourtController::delete/$1');
    
    // NEWS CRUD
    $routes->get('news', 'NewsController::index');
    $routes->post('news', 'NewsController::create');
    $routes->put('news/(:num)', 'NewsController::update/$1');
    $routes->delete('news/(:num)', 'NewsController::delete/$1');

    // COURTS HELPER (Para el selector del formulario pistas)
    $routes->get('courts-list', 'BookingController::getCourts');

    // LOCALITIES HELPER (Para el selector del formulario de registro)
    $routes->get('localities', 'LocalityController::index');

    // OFF CANVAS HELPER (Pistas libres en tiempo real)
    $routes->get('courts-available', 'BookingController::getAvailableCourtsNow');
});