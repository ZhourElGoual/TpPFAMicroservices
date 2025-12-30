<?php

namespace App\Controller;
use App\Service\JWTEncoderService;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;


class LoginController extends AbstractController
{
     private $jwtEncoder;
      public function __construct(JWTEncoderService $jwtEncoder)
    {
        $this->jwtEncoder = $jwtEncoder;
    }
    #[Route('/api/login', name: 'api_login', methods: ['POST'])]
    public function login(): JsonResponse
    {
         $user = $this->getUser(); // Symfony récupère l'utilisateur authentifié
        $token = $this->jwtEncoder->encode($user);
       return new JsonResponse(['token' => $token]);
    }
}
