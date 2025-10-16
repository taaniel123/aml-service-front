import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

export interface SanctionedPerson {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class SanctionService {

  private baseUrl = '/api/v1/sanctioned-persons';

  constructor(private http: HttpClient) {}

  getAll(): Observable<SanctionedPerson[]> {
    return this.http
      .get<SanctionedPerson[]>(this.baseUrl)
      .pipe(catchError(this.handleError));
  }

  checkName(name: string): Observable<boolean> {
    const params = new HttpParams().set('name', name);
    return this.http
      .get<boolean>(`${this.baseUrl}/check`, { params })
      .pipe(catchError(this.handleError));
  }

  add(name: string): Observable<number> {
    return this.http
      .post<number>(this.baseUrl, { name })
      .pipe(catchError(this.handleError));
  }

  update(id: number, name: string): Observable<void> {
    return this.http
      .put<void>(`${this.baseUrl}/${id}`, { id, name })
      .pipe(catchError(this.handleError));
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<void>(`${this.baseUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  private handleError(err: unknown) {
    return throwError(() => err);
  }
}
