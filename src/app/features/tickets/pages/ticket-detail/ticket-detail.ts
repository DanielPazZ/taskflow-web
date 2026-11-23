import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap, of, catchError, map, startWith } from 'rxjs';

import { TicketService } from '../../services/ticket';
import { Ticket } from '../../models/ticket.model';

interface DetailState {
  ticket: Ticket | null;
  loading: boolean;
  error: boolean;
}

@Component({
  selector: 'app-ticket-detail',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './ticket-detail.html',
  styleUrl: './ticket-detail.scss'
})
export class TicketDetail {

  private readonly route = inject(ActivatedRoute);
  private readonly ticketService = inject(TicketService);

  readonly state$ = this.route.paramMap.pipe(
    switchMap(params => {
      const id = params.get('id');
      if (!id) {
        return of({ ticket: null, loading: false, error: true });
      }
      return this.ticketService.getTicketById(id).pipe(
        map(ticket => ({ ticket, loading: false, error: false })),
        catchError(() => of({ ticket: null, loading: false, error: true })),
        startWith({ ticket: null, loading: true, error: false })
      );
    })
  );
}