import {useState} from 'react';

export default function UpdateTicketForm({ticket, onSave , onCancel}) {
    const [status, setStatus] = useState(ticket.status);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setIsSubmitting(true); 
        try{
            await onSave(ticket.id, status);
        }
        catch (error) {
            console.error('Error updating ticket:', error);
        }
        finally {
            setIsSubmitting(false);
        }
    }
    return (
        <form onSubmit={handleSubmit} className="card p-3 mb-4">
            <h5 className="card-title">Update Ticket Status</h5>
            <div className="mb-3">
                <label htmlFor="status" className="form-label">Status</label>
                <select
                    className="form-select"
                    id="status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="Open">Open</option>
                    <option value="InProgress">In Progress</option>
                    <option value="Closed">Closed</option>
                </select>
            </div>
            <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
            >
                {isSubmitting ? 'Updating...' : 'Update Ticket'}
            </button>
            <button
                type="button"
                className="btn btn-secondary ms-2"
                onClick={onCancel}
            >
                Cancel
            </button>
        </form>
    );
}