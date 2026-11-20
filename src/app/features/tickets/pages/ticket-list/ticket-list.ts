import { Component, computed, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';

import { catchError, of, switchMap } from 'rxjs';

import { toObservable } from '@angular/core/rxjs-interop';

import { TicketService } from '../../services/ticket';
import { TicketStatus } from '../../models/ticket.model';

interface TicketFilter {
  page: number;
  limit: number;
  status: TicketStatus | null;
}

@Component({
  selector: 'app-ticket-list',
  imports: [AsyncPipe],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.scss'
})
export class TicketList {
  private readonly ticketService = inject(TicketService);

  readonly filter = signal<TicketFilter>({
    page: 1,
    limit: 5,
    status: null
  });

  // Accesores derivados para mantener el template sin cambios
  readonly page = computed(() => this.filter().page);
  readonly limit = computed(() => this.filter().limit);
  readonly selectedStatus = computed(() => this.filter().status);

  readonly tickets$ = toObservable(this.filter).pipe(
    switchMap(filter =>
      this.ticketService.getTickets(
        filter.page,
        filter.limit,
        filter.status ?? undefined
      ).pipe(
        catchError(error => {
          console.error('Error al obtener tickets:', error);
          return of(null);
        })
      )
    )
  );

  changeStatus(value: string): void {
    const status = value === 'ALL'
      ? null
      : value as TicketStatus;

    this.filter.update(f => ({ ...f, status, page: 1 }));
  }

  changeLimit(value: string): void {
    this.filter.update(f => ({
      ...f,
      limit: Number(value),
      page: 1
    }));
  }

  changePage(value: number): void {
    this.filter.update(f => ({ ...f, page: value }));
  }
}