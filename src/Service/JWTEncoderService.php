<?php
namespace App\Service; 

use Lexik\Bundle\JWTAuthenticationBundle\Services\JWTTokenManagerInterface;
use Symfony\Component\Security\Core\User\UserInterface;

class JWTEncoderService
{
    private $jwtManager;

    public function __construct(JWTTokenManagerInterface $jwtManager)
    {
        $this->jwtManager = $jwtManager;
    }

  public function encode(UserInterface $user): string
{
    $payload = [
      'iss' => 'http://localhost:8080',       // Symfony
    'aud' => 'http://localhost:5032',      // .NET
        'exp' => time() + 3600,
        'username' => $user->getUserIdentifier(),
        'roles' => $user->getRoles(),
    ];

    return $this->jwtManager->encode($payload); // c'est important !
}
}
