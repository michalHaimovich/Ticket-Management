

using TicketsApi.Models;

namespace TicketsApi.Repositories;

public interface ITicketRepository
{
    public Task<Ticket> AddTicketAsync(Ticket ticket);

    public Task<bool> DeleteTicketAsync(int id);

    public Task<Ticket> GetTicketByIdAsync(int id);

    public Task<List<Ticket>> GetTicketsAsync(TicketStatus? status = null , TicketUrgency? urgency = null);

    public Task<Ticket> UpdateTicketStatusAsync(int id ,TicketStatus status);
}