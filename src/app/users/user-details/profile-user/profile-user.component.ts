import { Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppUser, AppUserFormData } from '../../../models/app-user'; 
import { AppUserService } from '../../../services/app-user.service';

@Component({
  selector: 'app-profile-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile-user.component.html',
  styleUrl: './profile-user.component.css'
})
export class ProfileUserComponent implements OnInit {
user: AppUser | null = null;
  isLoading = true;
  errorMessage = '';
  isEditing = false;
  successMessage = '';

  constructor(private userService: AppUserService) {}

  ngOnInit(): void {
    this.loadUserProfile();
  }

  loadUserProfile(): void {
    this.isLoading = true;
    this.userService.getCurrentUser().subscribe({
      next: (data) => {
        this.user = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Impossible de charger votre profil.';
        console.error(err);
        this.isLoading = false;
      }
    });
  }

  formatDate(dateStr?: string): string {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString();
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
  }

  saveChanges(): void {
    if (!this.user) return;

    const updateData: AppUserFormData = {
      username: this.user.username,
      email: this.user.email,
      firstName: this.user.firstName,
      lastName: this.user.lastName,
      phone: this.user.phone,
      address: this.user.address,
      roles: this.user.roles,
      cin:this.user.cin
    };

    this.userService.updateUser(this.user.id, updateData).subscribe({
      next: (updatedUser) => {
        this.user = updatedUser;
        this.successMessage = 'Profile mis à jour avec succès.';
        this.isEditing = false;
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Impossible de mettre à jour le profil.';
        console.error(err);
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }
}