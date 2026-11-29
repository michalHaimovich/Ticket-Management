import { useEffect, useState } from 'react'
import { getTickets, createTicket, updateTicket, deleteTicket } from './api/ticketsApi';
import CreateTicketForm from './components/CreateTicketForm';
import UpdateTicketForm from './components/UpdateTicketForm';
import LoadingSpinner from './components/LoadingSpinner';
import TicketItem from './components/TicketItem';

export default function App() {

  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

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
      }
      catch (err) {
        setError(err.message);
      }
      finally {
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
    setError(null)
    try {
      const updatedTicket = await updateTicket(id, updatedStatus);
      setTickets(prevTickets => prevTickets.map(t => t.id === id ? updatedTicket : t));
      setEditingTicket(null);
    }
    catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function handleTicketDeleted(id) {
    setError(null);
    try {
      await deleteTicket(id);
      setTickets(prevTickets => prevTickets.filter(t => t.id !== id));
      if (editingTicket?.id === id)
        setEditingTicket(null);
    }
    catch (err) {
      setError(err.message);
      throw err;
    }

  }
  return (
    <div>
      <h1>Ticket Management System</h1>
      {error && <div>{error}</div>}
      <CreateTicketForm onTicketCreated={handleTicketCreated} />
      <div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All</option>
          <option value="open">Open</option>
          <option value="in-progress">In progress</option>
          <option value="closed">Closed</option>
        </select>

        <select value={urgencyFilter} onChange={(e) => setUrgencyFilter(e.target.value)}>
          <option value="">All</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>
      {editingTicket && (
        <UpdateTicketForm
          key={editingTicket.id}
          ticket={editingTicket}
          onSave={handleTicketUpdated}
          onCancel={() => setEditingTicket(null)}
        />
      )
      }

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
