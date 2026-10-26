import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'tickets',
        pathMatch: 'full'
    },
    {
        path: 'tickets',
        loadComponent: () =>
            import('./features/tickets/pages/ticket-list/ticket-list')
                .then(m => m.TicketList)
    },
    {
        path: '**',
        redirectTo: 'tickets'
    }
];