using System.ComponentModel.DataAnnotations;
using TicketsApi.Models;

namespace TicketsApi.DTOs;

public class UpdateTicketStatusDto
{
    [Required]
    [EnumDataType(typeof(TicketStatus))]
    public TicketStatus ticketStatus {get; set;}
}