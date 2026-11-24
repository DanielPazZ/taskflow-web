import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';

import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        AuthService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('debe hacer login y guardar el token', () => {
    service.login({
      email: 'admin@taskflow.test',
      password: 'Password123!'
    }).subscribe();

    const request = httpMock.expectOne(
      'http://localhost:3000/api/auth/login'
    );

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      email: 'admin@taskflow.test',
      password: 'Password123!'
    });

    request.flush({ token: 'mock-jwt-token' });

    expect(service.getToken()).toBe('mock-jwt-token');
    expect(service.isLoggedIn()).toBe(true);
    expect(localStorage.getItem('taskflow_token')).toBe('mock-jwt-token');
  });

  it('logout debe limpiar el token', () => {
    service.login({
      email: 'admin@taskflow.test',
      password: 'Password123!'
    }).subscribe();

    const req = httpMock.expectOne(
      'http://localhost:3000/api/auth/login'
    );
    req.flush({ token: 'temp-token' });

    service.logout();

    expect(service.getToken()).toBeNull();
    expect(service.isLoggedIn()).toBe(false);
    expect(localStorage.getItem('taskflow_token')).toBeNull();
  });
});