import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { LoginRequest, LoginResponse } from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  // private readonly apiUrl = 'http://localhost:3000/api/auth';
  private readonly apiUrl = '/api/auth';
  private readonly tokenKey = 'taskflow_token';

  readonly token = signal<string | null>(this.loadToken());
  readonly isLoggedIn = signal<boolean>(this.token() !== null);

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.apiUrl}/login`, credentials)
      .pipe(
        tap(response => this.setToken(response.token))
      );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.token.set(null);
    this.isLoggedIn.set(false);
  }

  getToken(): string | null {
    return this.token();
  }

  private setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
    this.token.set(token);
    this.isLoggedIn.set(true);
  }

  private loadToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }
}