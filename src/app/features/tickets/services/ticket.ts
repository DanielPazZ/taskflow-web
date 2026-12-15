import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Ticket, TicketStatus } from '../models/ticket.model';
import { PaginatedResponse } from '../models/paginated-response.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  private readonly http = inject(HttpClient);

  // private readonly apiUrl = 'http://localhost:3000/api/tickets';
  private readonly apiUrl = '/api/tickets';

  getTickets(
    page: number = 1,
    limit: number = 10,
    status?: TicketStatus
  ): Observable<PaginatedResponse<Ticket>> {

    let params = new HttpParams()
      .set('page', page)
      .set('limit', limit);

    if (status) {
      params = params.set('status', status);
    }

    return this.http.get<PaginatedResponse<Ticket>>(
      this.apiUrl,
      { params }
    );
  }

  getTicketById(
    id: string
  ): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.apiUrl}/${id}`);
  }
} 