<?php

namespace App\EventListener;

use Lexik\Bundle\JWTAuthenticationBundle\Event\JWTCreatedEvent;

class JWTCreatedListener
{
    public function onLexikJwtAuthenticationOnJwtCreated(JWTCreatedEvent $event): void
    {
        $payload = $event->getData();

        $payload['iss'] = 'http://localhost:8080';
        $payload['aud'] = 'http://localhost:5032';

        $event->setData($payload);
    }
}
