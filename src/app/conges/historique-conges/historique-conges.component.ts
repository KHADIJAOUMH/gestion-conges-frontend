import { Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Conge } from '../../models/conge'; 
import { CongeService } from '../../services/conge.service'; 

@Component({
  selector: 'app-historique-conges',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './historique-conges.component.html',
  styleUrls: ['./historique-conges.component.css']
})
export class HistoriqueCongesComponent implements OnInit {
  conges: Conge[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(private congeService: CongeService) {}

  ngOnInit(): void {
    this.loadHistorique();
  }

  loadHistorique(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.congeService.getCongesByCurrentUser().subscribe({
      next: (data) => {
        this.conges = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = "Impossible de charger l'historique.";
        this.isLoading = false;
        console.error(err);
      }
    });
  }
}


