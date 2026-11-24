import { Routes } from '@angular/router';
import { authGuard } from './features/auth/guards/auth.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'tickets',
        pathMatch: 'full'
    },
    {
        path: 'login',
        loadComponent: () =>
            import('./features/auth/pages/login/login')
                .then(m => m.Login)
    },
    {
        path: 'tickets',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./features/tickets/pages/ticket-list/ticket-list')
                .then(m => m.TicketList)
    },
    {
        path: 'tickets/:id',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./features/tickets/pages/ticket-detail/ticket-detail')
                .then(m => m.TicketDetail)
    },
    {
        path: '**',
        redirectTo: 'tickets'
    }
];