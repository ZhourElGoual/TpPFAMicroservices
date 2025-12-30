import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PieceService } from '../services/pieces.service';
import { Piece } from '../models/piece.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pieces-list',
  templateUrl: './pieces-list.component.html',
  styleUrls: ['./pieces-list.component.css'],
   imports: [CommonModule] 
})
export class PiecesListComponent implements OnInit {


  pieces: Piece[] = [];

  constructor(private pieceService: PieceService, private router: Router) {}

  ngOnInit(): void {
    this.loadPieces();
  }

  loadPieces(): void {
    this.pieceService.getPieces().subscribe({
      next: (data: Piece[]) => this.pieces = data,
      error: (err) => console.error('Erreur chargement pièces', err)
    });
  }

  ajouterEquipement(pieceId: number) {
    this.router.navigate(['/add-equipement', pieceId]);
  }

    ajouterPiece() {
    // Simple redirection vers le formulaire d'ajout équipement
    this.router.navigate(['pieces/add']);
  }
}
