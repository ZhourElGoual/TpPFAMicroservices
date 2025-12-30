import { CommonModule } from '@angular/common';
import { PiecesListComponent } from '../pieces-list/pieces-list.component';
import { Equipement } from './equipement.model';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';

NgModule({
  declarations: [PiecesListComponent],
  imports: [CommonModule, RouterModule],
})

export interface Piece {
  id: number;
  nom: string;
  equipements?: Equipement[]; 
}