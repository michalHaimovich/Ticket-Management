import { useEffect, useState } from 'react'

import {
  getTickets,
  createTicket,
  updateTicket,
  deleteTicket
} from './api/ticketsApi';
import CreateTicketForm from './components/CreateTicketForm';
import UpdateTicketForm from './components/UpdateTicketForm';
import LoadingSpinner from './components/LoadingSpinner';
import TicketItem from './components/TicketItem';

export default function App() {

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [statusFilter, setStatusFilter] = useState('');
  const [urgencyFilter, setUrgencyFilter] = useState('');

  const [editingTicket, setEditingTicket] = useState(null);

  useEffect(() => {
    async function fetchTickets() {
      setLoading(true);
      setError(null);
      try {
        const fetchedTickets = await getTickets({ status: statusFilter, urgency: urgencyFilter });
        setTickets(fetchedTickets);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTickets();
  }, [statusFilter, urgencyFilter]);

  async function handleTicketCreated(newTicket) {
    setError(null);
    try {
      const createdTicket = await createTicket(newTicket);
      setTickets(prevTickets => [createdTicket, ...prevTickets]);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function handleTicketUpdated(id, updatedStatus) {
    setError(null);
    try {
      const updatedTicket = await updateTicket(id, updatedStatus);
      setTickets(prevTickets =>
        prevTickets.map(ticket =>
          ticket.id === id ? updatedTicket : ticket
        )
      );
      setEditingTicket(null);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function handleTicketDeleted(id) {
    setError(null);
    try {
      await deleteTicket(id);
      setTickets(prevTickets => prevTickets.filter(ticket => ticket.id !== id));
      if (editingTicket?.id === id) {
        setEditingTicket(null);
      }
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <div className="container my-4">
      <h1>Ticket Management System</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <CreateTicketForm onTicketCreated={handleTicketCreated} />
      <div className="mb-3">
        <div className="d-flex gap-3 align-items-center flex-wrap">
          <strong>Filter by:</strong>
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>

          <select
            className="form-select w-auto"
            value={urgencyFilter}
            onChange={(e) => setUrgencyFilter(e.target.value)}
          >
            <option value="">All Urgencies</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      {editingTicket && (
        <UpdateTicketForm
          key={editingTicket.id}
          ticket={editingTicket}
          onSave={handleTicketUpdated}
          onCancel={() => setEditingTicket(null)}
        />
      )}

      {loading ? (
        <LoadingSpinner />
      ) : tickets.length === 0 ? (
        <p className="text-center">No tickets found.</p>
      ) : (
        tickets.map(ticket => (
          <TicketItem
            key={ticket.id}
            ticket={ticket}
            onDelete={handleTicketDeleted}
            onUpdate={setEditingTicket}
          />
        ))
      )}
    </div>
  );
}
