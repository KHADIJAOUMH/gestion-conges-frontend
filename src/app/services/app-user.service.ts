import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, delay, map } from 'rxjs/operators';
import { AppUser, AppUserFormData} from '../models/app-user';


@Injectable({
  providedIn: 'root'
})
export class AppUserService {
  private apiUrl = 'http://localhost:8081/api/users';
  private useMock = false; 

  // 🔹 Données fictives (mock)
  private mockUsers: AppUser[] = [
    {
      id: 1,
      username: 'jdoe',
      email: 'john.doe@company.com',
      firstName: 'John',
      lastName: 'Doe',
      phone: '0600000000',
      address: '123 Main St',
      dateOfBirth: '1990-04-12',
      roles: ['Admin'],
      cin:"234455"
    },
    {
      id: 2,
      username: 'jsmith',
      email: 'jane.smith@company.com',
      firstName: 'Jane',
      lastName: 'Smith',
      phone: '0612345678',
      address: '45 Avenue de Paris',
      dateOfBirth: '1985-09-23',
      roles: ['User'],
      cin: "345666"
    }
  ];

  constructor(private http: HttpClient) {}

  /** Génération des headers avec token JWT */
  private getAuthHeaders(): { headers: HttpHeaders } {
    const token = localStorage.getItem('authToken'); 
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      })
    };
  }

  getUsers(): Observable<AppUser[]> {
    if (this.useMock) {
      return of([...this.mockUsers]).pipe(delay(500));
    }
    return this.http.get<AppUser[]>(this.apiUrl, this.getAuthHeaders());
  }

  getUserById(id: number): Observable<AppUser> {
    if (this.useMock) {
      const user = this.mockUsers.find(u => u.id === id);
      return user ? of({ ...user }).pipe(delay(300)) 
                  : throwError(() => new Error(`User with ID ${id} not found`));
    }
    return this.http.get<AppUser>(`${this.apiUrl}/${id}`, this.getAuthHeaders());
  }

  addUser(user: AppUserFormData): Observable<AppUser> {
    if (this.useMock) {
      const newUser: AppUser = {
        ...user,
        id: Math.max(...this.mockUsers.map(u => u.id)) + 1
      };
      this.mockUsers.push(newUser);
      return of({ ...newUser }).pipe(delay(500));
    }
    return this.http.post<AppUser>(this.apiUrl, user, this.getAuthHeaders());
  }

  updateUser(id: number, user: Partial<AppUserFormData>): Observable<AppUser> {
    if (this.useMock) {
      const index = this.mockUsers.findIndex(u => u.id === id);
      if (index !== -1) {
        this.mockUsers[index] = { ...this.mockUsers[index], ...user };
        return of({ ...this.mockUsers[index] }).pipe(delay(500));
      }
      return throwError(() => new Error(`User with ID ${id} not found`));
    }
    return this.http.patch<AppUser>(`${this.apiUrl}/${id}`, user, this.getAuthHeaders());
  }

  deleteUser(id: number): Observable<void> {
    if (this.useMock) {
      const index = this.mockUsers.findIndex(u => u.id === id);
      if (index !== -1) {
        this.mockUsers.splice(index, 1);
        return of(void 0).pipe(delay(500));
      }
      return throwError(() => new Error(`User with ID ${id} not found`));
    }

    return this.http.delete(`${this.apiUrl}/${id}`, {
      ...this.getAuthHeaders(),
      observe: 'response'
    }).pipe(
      map(response => {
        if (response.status === 200 || response.status === 204) {
          return void 0;
        }
        throw new Error('Failed to delete user');
      }),
      catchError(err => {
        console.error('Erreur lors de la suppression :', err);
        return throwError(() => new Error('Failed to delete user'));
      })
    );
  }

  getCurrentUser(): Observable<AppUser> {
    if (this.useMock) {
      const currentUser = this.mockUsers[1]; 
      return of({ ...currentUser }).pipe(delay(300));
    }
    return this.http.get<AppUser>(`${this.apiUrl}/me`, this.getAuthHeaders());
  }
}
