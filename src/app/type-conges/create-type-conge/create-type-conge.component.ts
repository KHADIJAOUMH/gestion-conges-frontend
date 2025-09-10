import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TypeCongeService } from '../../services/type-conge.service';
import { TypeConge } from '../../models/type-conge';

@Component({
  selector: 'app-create-type-conge',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-type-conge.component.html',
  styleUrl: './create-type-conge.component.css'
})
export class CreateTypeCongeComponent {

  newTypeConge: TypeConge = { name: '', description: '' };
  successMessage = '';
  errorMessage = '';

  constructor(private typeCongeService: TypeCongeService) {}

  onSubmit(): void {
    if (!this.newTypeConge.name) {
      this.errorMessage = 'Le nom du type de congé est obligatoire';
      return;
    }

    this.typeCongeService.createTypeConge(this.newTypeConge).subscribe({
      next: (created) => {
        this.successMessage = `Type de congé "${created.name}" créé avec succès`;
        this.newTypeConge = { name: '', description: '' }; // reset form
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = 'Erreur lors de la création du type de congé';
      }
    });
  }
}

