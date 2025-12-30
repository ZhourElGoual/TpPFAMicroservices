import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EquipementsService } from './services/equipement.service';
import { Equipement } from './models/equipement.model';
import { Router, ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-add-equipement',
  templateUrl: './equipement.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class AddEquipementComponent implements OnInit {
  pieceId!: number;
  newEquipement: Equipement = { nom: '', description: '', etat: false, pieceId: 0 };

  constructor(
    private route: ActivatedRoute,
    private equipementService: EquipementsService,
    public router: Router
  ) {}

ngOnInit() {
  this.pieceId = +this.route.snapshot.paramMap.get('pieceId')!;
  console.log('pieceId:', this.pieceId); 
  this.newEquipement.pieceId = this.pieceId;
}

 addEquipement() {
  if (!this.newEquipement.nom || !this.newEquipement.description) {
    console.warn('Nom et description obligatoires');
    return;
  }

  console.log('Objet envoyé:', this.newEquipement);

  this.equipementService.addEquipement(this.newEquipement).subscribe({
    next: () => this.router.navigate(['/pieces']),
    error: (err: any) => console.error('Erreur ajout équipement', err)
  });
}
}
