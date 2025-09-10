import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders , HttpParams } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Conge, CongeFormData, CongeUpdateData, CongeStatus} from '../models/conge';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CongeService {
private apiUrl = 'http://localhost:8081/api/conges'; 
  private useMock = false; 

  private mockConges: Conge[] = [];

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getAuthHeaders(): { headers: HttpHeaders } {
    const token = localStorage.getItem('authToken'); 
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      })
    };
  }

  getConges(status?: string): Observable<Conge[]> {
    if (this.useMock) {
      let filtered = [...this.mockConges];
      if (status) {
        filtered = filtered.filter(c => c.status?.toLowerCase() === status.toLowerCase());
      }
      return of(filtered).pipe(delay(500));
    }

    let params = new HttpParams();
    if (status) params = params.set('status', status);

    return this.http.get<Conge[]>(this.apiUrl, { params, ...this.getAuthHeaders() });
  }

  getCongeById(id: number): Observable<Conge> {
    if (this.useMock) {
      const cong = this.mockConges.find(c => c.id === id);
      if (cong) return of({ ...cong }).pipe(delay(300));
      return throwError(() => new Error(`Demande de congé #${id} introuvable`));
    }

    return this.http.get<Conge>(`${this.apiUrl}/${id}`, this.getAuthHeaders());
  }

  createConge(data: CongeFormData): Observable<Conge> {
    if (this.useMock) {
      const newConge: Conge = {
        id: this.mockConges.length + 1,
        ...data,
        status: 'PENDING'
      };
      this.mockConges.push(newConge);
      return of({ ...newConge }).pipe(delay(500));
    }

    return this.http.post<Conge>(this.apiUrl, data, this.getAuthHeaders());
  }

  updateConge(id: number, data: CongeUpdateData): Observable<Conge> {
    if (this.useMock) {
      const index = this.mockConges.findIndex(c => c.id === id);
      if (index === -1) return throwError(() => new Error(`Demande #${id} introuvable`));

      const updated = { ...this.mockConges[index], ...data };
      this.mockConges[index] = updated;
      return of({ ...updated }).pipe(delay(500));
    }

    return this.http.put<Conge>(`${this.apiUrl}/${id}`, data, this.getAuthHeaders());
  }

  deleteConge(id: number): Observable<void> {
    if (this.useMock) {
      const index = this.mockConges.findIndex(c => c.id === id);
      if (index === -1) return throwError(() => new Error(`Demande #${id} introuvable`));
      this.mockConges.splice(index, 1);
      return of(void 0).pipe(delay(500));
    }

    return this.http.delete<void>(`${this.apiUrl}/${id}`, this.getAuthHeaders());
  }

  
  approveConge(id: number): Observable<Conge> {
  if (this.useMock) {
    const conge = this.mockConges.find(c => c.id === id);
    if (!conge) return throwError(() => new Error('Congé introuvable'));
    conge.status = 'APPROVED';
    return of({...conge}).pipe(delay(500));
  }
  return this.http.patch<Conge>(`${this.apiUrl}/${id}/approve`, {}, this.getAuthHeaders());
}

rejectConge(id: number): Observable<Conge> {
  if (this.useMock) {
    const conge = this.mockConges.find(c => c.id === id);
    if (!conge) return throwError(() => new Error('Congé introuvable'));
    conge.status = 'REJECTED';
    return of({...conge}).pipe(delay(500));
  }
  return this.http.patch<Conge>(`${this.apiUrl}/${id}/reject`, {}, this.getAuthHeaders());
}


  getCongesByCurrentUser(): Observable<Conge[]> {
  return this.http.get<Conge[]>(`${this.apiUrl}/mine`, this.getAuthHeaders());
}

getCongesByUser(userId: number): Observable<Conge[]> {
  if (this.useMock) {
    const filtered = this.mockConges.filter(c => c.userId === userId);
    return of(filtered).pipe(delay(500));
  }

  return this.http.get<Conge[]>(`${this.apiUrl}/user/${userId}`, this.getAuthHeaders());
}

}