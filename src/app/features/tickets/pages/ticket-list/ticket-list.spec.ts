import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { TicketList } from './ticket-list';
import { TicketService } from '../../services/ticket';

import { Ticket } from '../../models/ticket.model';
import { PaginatedResponse } from '../../models/paginated-response.model';

describe('TicketList', () => {
  let component: TicketList;
  let fixture: ComponentFixture<TicketList>;

  const mockResponse: PaginatedResponse<Ticket> = {
    data: [
      {
        id: '1',
        title: 'Crear API de requisiciones',
        description: 'Implementar endpoints REST',
        priority: 'HIGH',
        project: 'Aplicación Farmacia',
        type: 'TASK',
        status: 'TODO',
        parentTicket: null
      }
    ],
    pagination: {
      page: 1,
      limit: 10,
      total: 1,
      totalPages: 1
    }
  };

  const ticketServiceMock = {
    getTickets: vi.fn()
  };

  beforeEach(async () => {
    ticketServiceMock.getTickets.mockReset();
    ticketServiceMock.getTickets.mockReturnValue(of(mockResponse));

    await TestBed.configureTestingModule({
      imports: [TicketList],
      providers: [
        {
          provide: TicketService,
          useValue: ticketServiceMock
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TicketList);
    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('debe crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debe solicitar los tickets al servicio', () => {
    expect(ticketServiceMock.getTickets).toHaveBeenCalledOnce();
  });

  it('debe mostrar los tickets recibidos', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain(
      'Crear API de requisiciones'
    );

    expect(compiled.textContent).toContain(
      'Aplicación Farmacia'
    );
  });

  it('debe mostrar el total de tickets', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain(
      'Total de tickets: 1'
    );
  });
});