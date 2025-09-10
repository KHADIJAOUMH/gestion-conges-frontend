import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CongeFormData } from '../../models/conge';
import { TypeConge } from '../../models/type-conge';
import { TypeCongeService } from '../../services/type-conge.service';
import { CongeService } from '../../services/conge.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-demander-conge',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './demander-conge.component.html',
  styleUrl: './demander-conge.component.css'
})
export class DemanderCongeComponent implements OnInit {
  typeConges: TypeConge[] = [];

  demandeConge: CongeFormData = {
    typeCongeId: 0,
    dateDebut: '',
    dateFin: '',
    motif: ''
  };

  successMessage = '';
  errorMessage = '';
  isLoading = false;

  constructor(
    private typeCongeService: TypeCongeService,
    private congeService: CongeService
  ) {}

  ngOnInit(): void {
    this.loadTypeConges();
  }

  // Charger les types de congés
  loadTypeConges(): void {
    this.typeCongeService.getTypeConges().subscribe({
      next: (types) => {
        this.typeConges = types;
      },
      error: () => {
        this.errorMessage = 'Impossible de charger les types de congés';
      }
    });
  }

  // Soumettre la demande
  onSubmit(): void {
    if (!this.demandeConge.typeCongeId || !this.demandeConge.dateDebut || !this.demandeConge.dateFin) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.congeService.createConge(this.demandeConge).subscribe({
      next: () => {
        this.successMessage = 'Votre demande de congé a été soumise avec succès.';
        this.demandeConge = { typeCongeId: 0, dateDebut: '', dateFin: '', motif: '' };
        this.isLoading = false;
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: () => {
        this.errorMessage = 'Erreur lors de la soumission de la demande de congé.';
        this.isLoading = false;
        setTimeout(() => (this.errorMessage = ''), 3000);
      }
    });
  }
}


