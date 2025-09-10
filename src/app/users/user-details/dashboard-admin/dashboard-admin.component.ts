import { Component, OnInit } from '@angular/core';
import { CongeService } from '../../../services/conge.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
@Component({
  selector: 'app-dashboard-admin',
  standalone: true,
  imports: [ CommonModule, RouterModule],
  templateUrl: './dashboard-admin.component.html',
  styleUrl: './dashboard-admin.component.css'
})
export class DashboardAdminComponent implements OnInit {
isLoading = true;
  errorMessage = '';
  pendingCount = 0;
  approvedCount = 0;
  rejectedCount = 0;

  constructor(private congeService: CongeService, private router: Router) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.isLoading = true;
    this.errorMessage = '';

    this.congeService.getConges().subscribe({
      next: (conges) => {
        this.pendingCount = conges.filter(c => c.status === 'PENDING').length;
        this.approvedCount = conges.filter(c => c.status === 'APPROVED').length;
        this.rejectedCount = conges.filter(c => c.status === 'REJECTED').length;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load admin dashboard data.';
        this.isLoading = false;
      }
    });
  }
  logout(): void {
    localStorage.removeItem('authToken');
    sessionStorage.removeItem('authToken');
    this.router.navigate(['/login']); 
  }
}

