export type TicketStatus =
  | 'TODO'
  | 'IN_PROGRESS'
  | 'WAITING_APPROVAL'
  | 'WAITING_USER'
  | 'BLOCKED'
  | 'DONE'
  | 'CANCELLED';

export interface Ticket {
  id: string;
  title: string;
  description: string | null;
  priority: string;
  project: string;
  type: string;
  status: TicketStatus;
  parentTicket: string | null;
}