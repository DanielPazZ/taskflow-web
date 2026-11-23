import { TestBed } from '@angular/core/testing';

import {
  provideHttpClient
} from '@angular/common/http';

import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';

import { TicketService } from './ticket';
import { PaginatedResponse } from '../models/paginated-response.model';
import { Ticket } from '../models/ticket.model';

describe('TicketService', () => {
  let service: TicketService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TicketService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(TicketService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe solicitar tickets con paginación predeterminada', () => {
    const mockResponse: PaginatedResponse<Ticket> = {
      data: [],
      pagination: {
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0
      }
    };

    let result: PaginatedResponse<Ticket> | undefined;

    service.getTickets().subscribe(response => {
      result = response;
    });

    const request = httpMock.expectOne(req =>
      req.method === 'GET' &&
      req.url === 'http://localhost:3000/api/tickets' &&
      req.params.get('page') === '1' &&
      req.params.get('limit') === '10'
    );

    request.flush(mockResponse);

    expect(result).toEqual(mockResponse);
  });

  it('debe enviar el filtro de estado', () => {
    service.getTickets(2, 5, 'IN_PROGRESS').subscribe();

    const request = httpMock.expectOne(req =>
      req.method === 'GET' &&
      req.params.get('page') === '2' &&
      req.params.get('limit') === '5' &&
      req.params.get('status') === 'IN_PROGRESS'
    );

    request.flush({
      data: [],
      pagination: {
        page: 2,
        limit: 5,
        total: 0,
        totalPages: 0
      }
    });
  });

  it('no debe enviar status cuando no se proporciona', () => {
    service.getTickets().subscribe();

    const request = httpMock.expectOne(
      'http://localhost:3000/api/tickets?page=1&limit=10'
    );

    expect(request.request.params.has('status')).toBe(false);

    request.flush({
      data: [],
      pagination: {
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0
      }
    });
  });

  it('debe solicitar un ticket por id', () => {
    const mockTicket: Ticket = {
      id: '1',
      title: 'Crear API de requisiciones',
      description: 'Implementar endpoints REST',
      priority: 'HIGH',
      project: 'Aplicación Farmacia',
      type: 'TASK',
      status: 'TODO',
      parentTicket: null
    };

    let result: Ticket | undefined;

    service.getTicketById('1').subscribe(response => {
      result = response;
    });

    const request = httpMock.expectOne(
      'http://localhost:3000/api/tickets/1'
    );

    expect(request.request.method).toBe('GET');

    request.flush(mockTicket);

    expect(result).toEqual(mockTicket);
  });
});