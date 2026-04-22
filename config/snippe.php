<?php

return [
    'api_key'    => env('SNIPPE_API_KEY', ''),
    'secret_key' => env('SNIPPE_SECRET_KEY', ''),
    'base_url'   => env('SNIPPE_BASE_URL', 'https://api.snippe.com/v1'),
    'env'        => env('SNIPPE_ENV', 'sandbox'),
    'networks'   => ['Airtel', 'MTN', 'Safaricom', 'Vodacom', 'Tigo', 'Halotel'],
];
