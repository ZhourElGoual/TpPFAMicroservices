import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Piece } from '../models/piece.model';

@Injectable({
  providedIn: 'root'
})
export class PieceService {

  private apiUrl = 'http://localhost:5032/api/pieces';

  constructor(private http: HttpClient) {}

getPieces(): Observable<Piece[]> {
  return this.http.get<Piece[]>('http://localhost:5032/api/pieces');
}

  addPiece(piece: Piece): Observable<Piece> {
    return this.http.post<Piece>(this.apiUrl, piece); 
  }
}
