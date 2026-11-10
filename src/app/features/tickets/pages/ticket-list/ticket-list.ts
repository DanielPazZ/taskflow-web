import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { catchError, of } from 'rxjs';
import { TicketService } from '../../services/ticket';

@Component({
  selector: 'app-ticket-list',
  imports: [AsyncPipe],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.scss'
})
export class TicketList {
  private readonly ticketService = inject(TicketService);

  readonly tickets$ = this.ticketService.getTickets().pipe(
    catchError((error) => {
      console.error('Error al obtener tickets:', error);
      return of(null);
    })
  );
}