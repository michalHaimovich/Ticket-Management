import {useState} from 'react';

export default function CreateTicketForm({onTicketCreated}) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [urgency, setUrgency] = useState('Low');
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        if (!title.trim() || !description.trim()) {
            alert('Please fill in all fields.');
            return;
        }
        setIsSubmitting(true);
        try {
            await onTicketCreated({title, description, urgency});
            setTitle('');
            setDescription('');
            setUrgency('Low');
        }
        catch  {
        }   
        finally {
            setIsSubmitting(false);
        }
    } 

    return (
        <form onSubmit={handleSubmit} className="card p-3 mb-4">
            <h5 className="card-title">Create New Ticket</h5>
            <div className="mb-3">
                <label htmlFor="title" className="form-label">Title</label>
                <input
                    type="text"
                    className="form-control"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>
            <div className="mb-3">
                <label htmlFor="description" className="form-label">Description</label>
                <textarea
                    className="form-control"
                    id="description"
                    rows="3"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                ></textarea>
            </div>
            <div className="mb-3">
                <label htmlFor="urgency" className="form-label">Urgency</label>
                <select
                    className="form-select"
                    id="urgency"
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value)}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
            </div>
            <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
            >
                {isSubmitting ? 'Creating...' : 'Create Ticket'}
            </button>
        </form>
    );
}