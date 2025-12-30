import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';
import { Equipement } from '../models/equipement.model';

@Injectable({ providedIn: 'root' })
export class EquipementsService {
  
  private apiUrl = 'http://localhost:5032/api/equipements';

  constructor(private http: HttpClient, private auth: AuthService) {}

  private getHeaders() {
    const token = this.auth.getToken();
    return { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) };
  }

  addEquipement(equipement: Equipement): Observable<Equipement> {
    return this.http.post<Equipement>(this.apiUrl, equipement, this.getHeaders());
  }

  getEquipementsByPiece(pieceId: number): Observable<Equipement[]> {
    
    return this.http.get<Equipement[]>(`${this.apiUrl}/bypiece/${pieceId}`, this.getHeaders());
  }
}
