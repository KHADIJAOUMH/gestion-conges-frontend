import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CongeService } from '../../services/conge.service';
import { Conge } from '../../models/conge';

@Component({
  selector: 'app-user-leaves',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-leaves.component.html',
  styleUrls: ['./user-leaves.component.css'] 
})
export class UserLeavesComponent implements OnInit {

  userId!: number;
  leaves: Conge[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private congeService: CongeService
  ) {}

  ngOnInit(): void {
    this.userId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadLeaves();
  }

loadLeaves(): void {
  this.isLoading = true;
  this.congeService.getCongesByUser(this.userId).subscribe({
    next: (data) => {
      this.leaves = data;
      this.isLoading = false;
    },
    error: (err) => {
      console.error('Erreur chargement congés', err);
      this.errorMessage = 'Impossible de charger les congés de cet utilisateur.';
      this.isLoading = false;
    }
  }); 
} 


  private setMockLeaves(): void {
    this.leaves = [
      {
        id: 1,
        dateDebut: '2025-09-01',
        dateFin: '2025-09-05',
        motif: 'Vacances en famille',
        status: 'APPROVED'
      },
      {
        id: 2,
        dateDebut: '2025-08-15',
        dateFin: '2025-08-16',
        motif: 'Maladie',
        status: 'REJECTED'
      },
      {
        id: 3,
        dateDebut: '2025-07-20',
        dateFin: '2025-07-25',
        motif: 'Voyage',
        status: 'PENDING'
      }
    ];
  }
}

