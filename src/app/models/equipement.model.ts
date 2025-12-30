

export interface Equipement {
  id?: number;
  nom: string;
  description: string;
  etat: boolean;      // on/off
  pieceId: number;    // obligatoire : référence à la pièce
}