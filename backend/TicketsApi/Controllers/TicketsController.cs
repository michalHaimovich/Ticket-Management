using TicketsApi.DTOs;
using TicketsApi.Models;
using TicketsApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace TicketsApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TicketsController : ControllerBase
{
    private readonly ITicketService ticketService;

    public TicketsController(ITicketService ts)
    {
        this.ticketService = ts;
    }

    [HttpGet]
    public async Task<ActionResult<List<TicketResposeDto>>> GetTickets( [FromQuery] TicketStatus? status, [FromQuery] TicketUrgency urgency)
    {
        if (status.HasValue && !Enum.IsDefined(status.Value))
            return BadRequest(new { message = "Invalid status value." });
        
        var tickets = await ticketService.GetTicketsAsync(status , urgency);
        
        return Ok(tickets);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<TicketResposeDto>> GetTicketById(int id)
    {
        var ticket = await ticketService.GetTicketByIdAsync(id);
        if(ticket == null)
            return NotFound(new {message = "Ticket eith id: " + id + " not found"});
        return Ok(ticket);
    }

    [HttpPost]
    public async Task<ActionResult<TicketResposeDto>> CreateTicket([FromBody] CreateTicketDto dto)
    {
        return await ticketService.CreateTicketAsync(dto);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteTicket(int id)
    {
        var deleted = await ticketService.DeleteTicketAsync(id);
        if(!deleted)
            return NotFound(new {message = "Ticket eith id: " + id + " not found"});
        return NoContent();
    }
    
    [HttpPut("{id}/status")]
    public async Task<ActionResult<TicketResposeDto>> UpdateTicketStatus(int id, [FromBody] TicketStatus status)
    {
        var updatedTicket = await ticketService.UpdateTicketStatusAsync(id, status);
        if(updatedTicket == null)
            return NotFound(new {message = "Ticket eith id: " + id + " not found"});
        return Ok(updatedTicket);
    }

}
