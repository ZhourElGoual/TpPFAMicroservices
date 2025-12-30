import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { PiecesComponent } from './pages/pieces/pieces.component';
import { AddEquipementComponent } from './AddEquipementComponent';
import { PiecesListComponent } from './pieces-list/pieces-list.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'add-equipement/:pieceId', component: AddEquipementComponent },
  { path: 'pieces', component: PiecesListComponent },
  { path: 'pieces/add', component: PiecesComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
];
