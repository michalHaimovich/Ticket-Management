

using TicketsApi.DTOs;
using TicketsApi.Models;
using TicketsApi.Repositories;

namespace TicketsApi.Services;

public class TicketService : ITicketService
{

    private readonly ITicketRepository ticketRepository;

    public TicketService(ITicketRepository tr)
    {
            this.ticketRepository = tr;
    }

    private static TicketResposeDto MapToDto(Ticket ticket) => new()
    {
        Id = ticket.Id,
        Title = ticket.Title,
        Description = ticket.Description,
        Urgency = ticket.Urgency,
        Status = ticket.Status,
        CreatedAt = ticket.CreatedAt
    };

    public async Task<TicketResposeDto> CreateTicketAsync(CreateTicketDto ticketDto)
    {
        var ticket =  new Ticket
        {
            Title = ticketDto.Title,
            Description = ticketDto.Description,
            Status = ticketDto.Status,
            Urgency = ticketDto.Urgency,
            CreatedAt = DateTime.Now,
        
        };

        return MapToDto(await ticketRepository.AddTicketAsync(ticket));
    }

    public async Task<bool> DeleteTicketAsync(int id)
    {
        return await ticketRepository.DeleteTicketAsync(id);
    }

    public async Task<TicketResposeDto> GetTicketByIdAsync(int id)
    {
       var ticket = await ticketRepository.GetTicketByIdAsync(id);
        return ticket == null ? null : MapToDto(ticket);
    }

    public async Task<List<TicketResposeDto>> GetTicketsAsync(TicketStatus? status = null, TicketUrgency? urgency = null)
    {
       var tickets = await ticketRepository.GetTicketsAsync(status, urgency);
       return tickets.Select(MapToDto).ToList();
    }

    public async Task<TicketResposeDto> UpdateTicketStatusAsync(int id, TicketStatus status)
    {
        var ticket = await ticketRepository.UpdateTicketStatusAsync(id, status);
        return ticket == null ? null : MapToDto(ticket);
    }
}