import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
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

  it('debe resetear la página a 1 y aplicar el filtro al cambiar de estado', async () => {
    // Arrange: primero nos movemos a página 2
    component.changePage(2);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.page()).toBe(2);

    ticketServiceMock.getTickets.mockClear();

    // Act: cambiamos el filtro
    component.changeStatus('TODO');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    // Assert
    expect(component.page()).toBe(1);
    expect(component.selectedStatus()).toBe('TODO');
    expect(ticketServiceMock.getTickets).toHaveBeenCalledOnce();
    expect(ticketServiceMock.getTickets).toHaveBeenLastCalledWith(1, 5, 'TODO');
  });

  it('debe resetear la página a 1 y aplicar el nuevo límite al cambiar tickets por página', async () => {
    // Arrange
    component.changePage(3);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    ticketServiceMock.getTickets.mockClear();

    // Act
    component.changeLimit('10');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    // Assert
    expect(component.page()).toBe(1);
    expect(component.limit()).toBe(10);
    expect(ticketServiceMock.getTickets).toHaveBeenCalledOnce();
    expect(ticketServiceMock.getTickets).toHaveBeenLastCalledWith(1, 10, undefined);
  });

  it('debe cambiar la página sin modificar el límite ni el estado', async () => {
    ticketServiceMock.getTickets.mockClear();

    // Act
    component.changePage(3);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    // Assert
    expect(component.page()).toBe(3);
    expect(component.limit()).toBe(5);
    expect(component.selectedStatus()).toBeNull();
    expect(ticketServiceMock.getTickets).toHaveBeenCalledOnce();
    expect(ticketServiceMock.getTickets).toHaveBeenLastCalledWith(3, 5, undefined);
  });

  it('debe mostrar mensaje de error cuando el servicio falla', async () => {
    // Arrange: reconfigurar el mock para que falle
    ticketServiceMock.getTickets.mockReturnValue(
      throwError(() => new Error('HTTP 500'))
    );

    // Forzar una nueva petición cambiando un filtro
    component.changeStatus('TODO');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    // Assert
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain(
      'Cargando tickets o no se pudo obtener la información.'
    );
  });

  it('debe mostrar mensaje cuando no hay tickets', async () => {
    // Arrange: respuesta vacía
    const emptyResponse: PaginatedResponse<Ticket> = {
      data: [],
      pagination: {
        page: 1,
        limit: 5,
        total: 0,
        totalPages: 0
      }
    };

    ticketServiceMock.getTickets.mockReturnValue(of(emptyResponse));

    // Forzar una nueva petición
    component.changeStatus('TODO');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    // Assert
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain(
      'No hay tickets registrados.'
    );
  });
});