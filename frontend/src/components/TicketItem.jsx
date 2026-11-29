const urgencyLevelsColors = {
    Low: "bg-secondary",
    Medium: "bg-warning text-dark",
    High: "bg-danger"
};

const statusColors = {
    Open: "bg-success",
    InProgress: "bg-info text-dark",
    Closed: "bg-secondary"
};
export default function TicketItem({ ticket, onDelete, onUpdate }) {
    return (
        <div className="card p-3 mb-3 shadow-sm">
            <div className="d-flex justify-content-between align-items-center">
                <div>
                    <h5 className="card-title">{ticket.title}</h5>
                    <p className="card-text">{ticket.description}</p>

                    <div className="d-flex gap-2 align-items-center">
                        <span className={`badge ${urgencyLevelsColors[ticket.urgency]}`}>{ticket.urgency}</span>
                        <span className={`badge ${statusColors[ticket.status]}`}>{ticket.status}</span>
                        <small className="text-muted">Created at: {new Date(ticket.createdAt).toLocaleString()}</small>
                    </div>
                </div>

                <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-outline-primary" onClick={() => onUpdate(ticket)}>
                        {ticket.status === "open" ? "Close" : "Reopen"}
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(ticket.id)}>Delete</button>
                </div>
            </div>
        </div>
           

    )
}