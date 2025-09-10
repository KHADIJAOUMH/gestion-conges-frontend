import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppUser } from '../../../models/app-user';
import { AppUserService } from '../../../services/app-user.service';
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-dashboard-user',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard-user.component.html',
  styleUrl: './dashboard-user.component.css'
})
export class DashboardUserComponent implements OnInit{
user: AppUser | null = null;
  isLoading = true;
  errorMessage = '';
  

  constructor(private userService: AppUserService, private router: Router) {}

  ngOnInit(): void {
    this.loadUserData();
  }

  loadUserData(): void {
    this.isLoading = true;
    this.userService.getCurrentUser().subscribe({
      next: (data) => {
        this.user = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Impossible de charger les informations utilisateur.';
        console.error(err);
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