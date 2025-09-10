import { Component, OnInit } from '@angular/core';
import { AppUserService } from '../../services/app-user.service';
import { CongeService } from '../../services/conge.service';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AppUser, AppUserFormData } from '../../models/app-user';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Conge } from '../../models/conge';



@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css']
})
export class UsersListComponent implements OnInit {
  users: AppUser[] = [];
  selectedUser: AppUser | null = null;
  userForm: FormGroup;
  isEditing = false;
  isAdding = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  showLeaves = false;
  userLeaves: Conge[] = [];

  constructor(
    private userService: AppUserService,
    private congeService: CongeService,
    private fb: FormBuilder
  ) {
    // Initialisation du formulaire avec validations de base
    this.userForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: [''],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      cin: ['', Validators.required],
      phone: ['', [Validators.pattern('^[0-9]{10}$')]],
      address: [''],
      dateOfBirth: [''],
      roles: [[], Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  /** Charger la liste des utilisateurs */
  loadUsers(): void {
    this.isLoading = true;
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.isLoading = false;
      },
      error: (error) => this.handleError('Échec du chargement des utilisateurs.', error)
    });
  }

  /** Préparer l’ajout d’un nouvel utilisateur */
  startAddUser(): void {
    this.isAdding = true;
    this.isEditing = false;
    this.selectedUser = null;
    this.userForm.reset();
    this.userForm.enable();

    this.userForm.get('username')?.setValidators([Validators.required, Validators.minLength(3)]);
  this.userForm.get('email')?.setValidators([Validators.required, Validators.email]);
  this.userForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
  this.userForm.get('firstName')?.setValidators([Validators.required]);
  this.userForm.get('lastName')?.setValidators([Validators.required]);
  this.userForm.get('cin')?.setValidators([Validators.required]);
  this.userForm.get('roles')?.setValidators([Validators.required]);

  this.userForm.updateValueAndValidity();
  }

  /** Préparer la modification d’un utilisateur */
  startEditUser(user: AppUser): void {
  this.isEditing = true;
  this.isAdding = false;
  this.selectedUser = user;

  // Remplir le formulaire avec les valeurs existantes
  this.userForm.patchValue({
    username: user.username,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    cin: user.cin,
    phone: user.phone,
    address: user.address,
    dateOfBirth: user.dateOfBirth,
    roles: user.roles
  });

  this.userForm.get('username')?.disable();
  this.userForm.get('cin')?.disable();

  Object.keys(this.userForm.controls).forEach(key => {
    if (key !== 'username' && key !== 'cin') {
      this.userForm.get(key)?.clearValidators();
      this.userForm.get(key)?.updateValueAndValidity();
    }
  });

  this.userForm.get('password')?.clearValidators();
  this.userForm.get('password')?.updateValueAndValidity();
}

  onSubmit(): void {
    if (!this.userForm.valid) {
      this.markFormGroupTouched(this.userForm);
      return;
    }

    this.isLoading = true;
    const formData: any = { ...this.userForm.getRawValue() };

  if (formData.roles && Array.isArray(formData.roles)) {
    formData.roles = formData.roles.map((r: string) => r.replace('ROLE_', ''));
  }
    if (this.isAdding) {
      this.userService.addUser(formData).subscribe({
        next: () => {
          this.handleSuccess('Utilisateur ajouté avec succès ✅');
          this.loadUsers();
        },
        error: (error) => this.handleBackendErrors(error)
      });
    } else if (this.isEditing && this.selectedUser) {
      const updateData: any = {};
      Object.keys(formData).forEach(key => {
        if (formData[key] !== null && formData[key] !== undefined && formData[key] !== '') {
          updateData[key] = formData[key];
        }
      });

      this.userService.updateUser(this.selectedUser.id, updateData).subscribe({
        next: () => {
          this.handleSuccess('Utilisateur mis à jour avec succès ✅');
          this.loadUsers();
        },
        error: (error) => this.handleBackendErrors(error)
      });
    }
  }

  deleteUser(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      this.isLoading = true;
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.handleSuccess('Utilisateur supprimé avec succès ✅');
          this.loadUsers();
        },
        error: (error) => this.handleBackendErrors(error)
      });
    }
  }

  viewUser(user: AppUser): void {
    this.selectedUser = user;
    this.isAdding = false;
    this.isEditing = false;
  }

  resetForm(): void {
    this.isAdding = false;
    this.isEditing = false;
    this.selectedUser = null;
    this.userForm.reset();
    this.userForm.enable();
    this.errorMessage = '';
    this.successMessage = '';
    this.isLoading = false;
  }

 
  private handleBackendErrors(error: any) {
    this.isLoading = false;

    if (error?.error?.errors) {
      
      Object.keys(error.error.errors).forEach(field => {
        const control = this.userForm.get(field);
        if (control) {
          control.setErrors({ backend: error.error.errors[field] });
        }
      });
      this.errorMessage = 'Veuillez corriger les erreurs du formulaire.';
    } else if (error?.error?.message) {
      this.errorMessage = error.error.message;
    } else {
      this.errorMessage = 'Erreur serveur inconnue.';
    }
  }

  private handleError(message: string, error: any) {
    this.isLoading = false;
    this.errorMessage = message;
    console.error(message, error);
  }

  private handleSuccess(message: string) {
    this.successMessage = message;
    this.resetForm();
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.userForm.get(fieldName);
    return !!field && field.invalid && (field.touched || field.dirty);
  }

  getFieldError(fieldName: string): string | null {
    const control = this.userForm.get(fieldName);
    if (!control || !control.errors) return null;
    if (control.errors['required']) return 'Ce champ est obligatoire.';
    if (control.errors['minlength']) return `Minimum ${control.errors['minlength'].requiredLength} caractères.`;
    if (control.errors['email']) return 'Email invalide.';
    if (control.errors['pattern']) return 'Format invalide.';
    if (control.errors['backend']) return control.errors['backend'];
    return null;
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      formGroup.get(key)?.markAsTouched();
    });
  }

closeDetail(): void {
  this.selectedUser = null;
  this.isAdding = false;
  this.isEditing = false;
  this.errorMessage = '';
  this.successMessage = '';
}
getRoles(user: AppUser): string {
  if (!user.roles || user.roles.length === 0) return 'N/A';
  return user.roles.map(r => r.replace('ROLE_', '')).join(', ');
}
}






