import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of, throwError, Subject } from 'rxjs';
import { vi } from 'vitest';

import { TicketDetail } from './ticket-detail';
import { TicketService } from '../../services/ticket';
import { Ticket } from '../../models/ticket.model';

describe('TicketDetail', () => {
  let component: TicketDetail;
  let fixture: ComponentFixture<TicketDetail>;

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

  const ticketServiceMock = {
    getTicketById: vi.fn()
  };

  beforeEach(() => {
    ticketServiceMock.getTicketById.mockReset();
    ticketServiceMock.getTicketById.mockReturnValue(of(mockTicket));

    TestBed.configureTestingModule({
      imports: [TicketDetail],
      providers: [
        provideRouter([]),
        { provide: TicketService, useValue: ticketServiceMock },
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ id: '1' }))
          }
        }
      ]
    });

    fixture = TestBed.createComponent(TicketDetail);
    component = fixture.componentInstance;
  });

  it('debe crear el componente', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('debe llamar al servicio con el id correcto', () => {
    fixture.detectChanges();
    expect(ticketServiceMock.getTicketById).toHaveBeenCalledWith('1');
  });

  it('debe mostrar el título del ticket al cargar', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Crear API de requisiciones');
  });

  it('debe mostrar estado de carga inicialmente', () => {
    ticketServiceMock.getTicketById.mockReturnValue(
      new Subject<Ticket>().asObservable()
    );
    fixture = TestBed.createComponent(TicketDetail);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Cargando ticket...');
  });

  it('debe mostrar mensaje de error cuando el servicio falla', () => {
    ticketServiceMock.getTicketById.mockReturnValue(
      throwError(() => new Error('HTTP 500'))
    );
    fixture = TestBed.createComponent(TicketDetail);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('No se pudo cargar el ticket.');
  });
});