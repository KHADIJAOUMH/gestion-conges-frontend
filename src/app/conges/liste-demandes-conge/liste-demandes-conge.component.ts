import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CongeService } from '../../services/conge.service';
import { Conge, CongeStatus } from '../../models/conge';
import { AppUser } from '../../models/app-user';
import { TypeConge } from '../../models/type-conge';

@Component({
  selector: 'app-liste-demandes-conge',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './liste-demandes-conge.component.html',
  styleUrl: './liste-demandes-conge.component.css'
})
export class ListeDemandesCongeComponent implements OnInit {
  conges: Conge[] = [];
  filteredConges: Conge[] = [];
  isLoading = true;
  errorMessage = '';
  successMessage = '';
  statusFilter: CongeStatus | '' = '';

  constructor(private congeService: CongeService) {}

  ngOnInit(): void {
    this.loadConges();
  }

  loadConges(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.congeService.getConges().subscribe({
      next: (data) => {
        this.conges = data;
        this.applyFilter();
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = "Impossible de charger les demandes de congé.";
        console.error(err);
        this.isLoading = false;
      }
    });
  }

  applyFilter(): void {
    if (!this.statusFilter) {
      this.filteredConges = [...this.conges];
    } else {
      this.filteredConges = this.conges.filter(
        c => c.status?.toLowerCase() === this.statusFilter.toLowerCase()
      );
    }
  }

  onFilterChange(): void {
    this.applyFilter();
  }

  approveConge(conge: Conge): void {
    if (!conge.id) return;
    this.congeService.approveConge(conge.id).subscribe({
      next: (updated) => {
        conge.status = updated.status;
        this.successMessage = `Demande #${conge.id} approuvée.`;
        this.clearMessagesAfterDelay();
        this.applyFilter();
      },
      error: (err) => {
        this.errorMessage = `Erreur lors de l’approbation de la demande #${conge.id}.`;
        console.error(err);
        this.clearMessagesAfterDelay();
      }
    });
  }

  rejectConge(conge: Conge): void {
    if (!conge.id) return;
    this.congeService.rejectConge(conge.id).subscribe({
      next: (updated) => {
        conge.status = updated.status;
        this.successMessage = `Demande #${conge.id} rejetée.`;
        this.clearMessagesAfterDelay();
        this.applyFilter();
      },
      error: (err) => {
        this.errorMessage = `Erreur lors du rejet de la demande #${conge.id}.`;
        console.error(err);
        this.clearMessagesAfterDelay();
      }
    });
  }


  deleteConge(conge: Conge): void {
    if (!conge.id) return;
    this.congeService.deleteConge(conge.id).subscribe({
      next: () => {
        this.conges = this.conges.filter(c => c.id !== conge.id);
        this.successMessage = `Demande #${conge.id} supprimée.`;
        this.clearMessagesAfterDelay();
        this.applyFilter();
      },
      error: (err) => {
        this.errorMessage = `Erreur lors de la suppression de la demande #${conge.id}.`;
        console.error(err);
        this.clearMessagesAfterDelay();
      }
    });
  }

  private clearMessagesAfterDelay(): void {
    setTimeout(() => {
      this.errorMessage = '';
      this.successMessage = '';
    }, 3000);
  }
}