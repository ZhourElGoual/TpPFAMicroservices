import { Component, OnInit } from '@angular/core';
import { PieceService  } from '../../services/pieces.service'; 
import { Piece } from '../../models/piece.model'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pieces',
  templateUrl: './pieces.component.html',
  styleUrls: ['./pieces.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class PiecesComponent implements OnInit {
  pieces: Piece[] = [];
  newPiece: Piece = {
    nom: '',
    id: 0
  };

  constructor(private PieceService: PieceService, public router: Router) {}

  ngOnInit() {
    this.loadPieces();
  }

  loadPieces() {
    this.PieceService.getPieces().subscribe({
      next: (data) => this.pieces = data,
      error: (err) => console.error('Erreur chargement pièces', err)
    });
  }

  addPiece() {
    if (!this.newPiece.nom) {
      console.warn('Le nom est obligatoire');
      return;
    }

    this.PieceService.addPiece(this.newPiece).subscribe({
      next: (piece: { id: any; }) => {
        // Redirection vers le formulaire ajout équipement avec l'id de la pièce
        this.router.navigate(['/add-equipement', piece.id]);
      },
      error: (err: any) => console.error('Erreur ajout pièce', err)
    });
  }
}
