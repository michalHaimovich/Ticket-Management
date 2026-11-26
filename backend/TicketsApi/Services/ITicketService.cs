
using TicketsApi.DTOs;
using TicketsApi.Models;

namespace TicketsApi.Services;

public interface ITicketService
{
    public Task<TicketResposeDto> CreateTicketAsync(CreateTicketDto ticket);

    public Task<bool> DeleteTicketAsync(int id);

    public Task<TicketResposeDto> GetTicketByIdAsync(int id);

    public Task<List<TicketResposeDto>> GetTicketsAsync(TicketStatus? status = null , TicketUrgency? urgency = null);

    public Task<TicketResposeDto> UpdateTicketStatusAsync(int id ,TicketStatus status);
    
}