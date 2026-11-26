
using TicketsApi.Models;
using TicketsApi.Data;
using Microsoft.EntityFrameworkCore;

namespace TicketsApi.Repositories;

public class TicketRepository : ITicketRepository
{
    private readonly AppDbContext dbContext;

    public TicketRepository(AppDbContext appDb)
    {
        dbContext = appDb;
    }

    public async Task<Ticket> AddTicketAsync(Ticket ticket)
    {
        dbContext.tickets.Add(ticket);
        await dbContext.SaveChangesAsync();
        return ticket;
    }

    public async Task<bool> DeleteTicketAsync(int id)
    {
        Ticket ticket = await GetTicketByIdAsync(id);
        if(ticket == null)
            return false;
        dbContext.tickets.Remove(ticket);
        await dbContext.SaveChangesAsync();
        return true;
    }

    public async Task<Ticket> GetTicketByIdAsync(int id)
    {
        return await dbContext.tickets.FirstOrDefaultAsync(t => t.Id == id);
    }

    public async Task<List<Ticket>> GetTicketsAsync(TicketStatus? status = null, TicketUrgency? urgency = null)
    {
       IQueryable<Ticket> query = dbContext.tickets.AsNoTracking();

       if(status != null)
            query = query.Where(t => t.Status == status);
        
        if(urgency != null)
            query = query.Where(t => t.Urgency == urgency);
        
        return await query.ToListAsync();

    }

    public async Task<Ticket> UpdateTicketStatusAsync(int id, TicketStatus status)
    {
       var ticket = await GetTicketByIdAsync(id);
       if(ticket == null)
            return null;
        
        ticket.Status = status;
        await dbContext.SaveChangesAsync();
        return ticket;
    }
}
