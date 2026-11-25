using System.ComponentModel.DataAnnotations;
using TicketsApi.Models;

namespace TicketsApi.DTOs;

public class CreateTicketDto
{
    [Required(ErrorMessage = "Ticket title is requird")]
    [StringLength(100, MinimumLength =2)]
    public string Title {get; set;} = string.Empty;

    [Required(ErrorMessage = "Ticket description is requird")]
    [StringLength(1000 , MinimumLength = 2)]
    public string Description {get; set;} = string.Empty;

    [EnumDataType(typeof(TicketUrgency))]
    public TicketUrgency Urgency {get; set;}

    [EnumDataType(typeof(TicketStatus))]
    public TicketStatus Status {get; set;}
}