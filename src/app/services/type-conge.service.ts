import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { TypeConge } from '../models/type-conge';

@Injectable({
  providedIn: 'root'
})
export class TypeCongeService {

  private apiUrl = 'http://localhost:8081/api/typeconges'; 
  private useMock = false;

  // Mock data
  private mockTypeConges: TypeConge[] = [
    { id: 1, name: 'Congé annuel', description: 'Vacances annuelles', congeByTyped: [] },
    { id: 2, name: 'Congé maladie', description: 'Absence pour maladie', congeByTyped: [] },
  ];

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): { headers: HttpHeaders } {
  const token = localStorage.getItem('authToken');
  return {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    })
  };
}


  getTypeConges(): Observable<TypeConge[]> {
    if (this.useMock) {
      return of(this.mockTypeConges).pipe(delay(500));
    }
    return this.http.get<TypeConge[]>(this.apiUrl, this.getAuthHeaders());
  }

  createTypeConge(typeConge: TypeConge): Observable<TypeConge> {
    if (this.useMock) {
      const newType = { ...typeConge, id: this.mockTypeConges.length + 1, congeByTyped: [] };
      this.mockTypeConges.push(newType);
      return of(newType).pipe(delay(500));
    }
    return this.http.post<TypeConge>(this.apiUrl, typeConge, this.getAuthHeaders());
  }
}
