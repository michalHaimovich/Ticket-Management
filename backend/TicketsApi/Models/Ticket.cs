namespace TicketApi.Models;

public class Ticket
{
    public int Id;
    public string Title;
    public string Discription;
    public TicketUrgency Urgency;
    public TicketStatus Status;
    public DateTime CreatedAt;
}