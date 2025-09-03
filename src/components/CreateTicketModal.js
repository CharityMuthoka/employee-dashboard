import React, { useState } from 'react';
import '../styles/styles.css'; 


const CreateTicketModal = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTicket = {
      title,
      category,
      priority,
      description,
    };

    console.log('New ticket:', newTicket);

    // Reset form 
    setTitle('');
    setCategory('');
    setPriority('');
    setDescription('');

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-button" onClick={onClose}>
          &times;
        </button>

        <form onSubmit={handleSubmit} className="leave-form-wrapper leave-form">
          <h3 className="form-title">Create Support Ticket</h3>

          <div className="form-group">
            <label>Issue Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Brief discussion of your issue"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="">Select category</option>
                <option value="HR">HR</option>
                <option value="Technical">Technical</option>
              </select>
            </div>

            <div className="form-group">
              <label>Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                required
              >
                <option value="">Select priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              placeholder="Please describe your issue in detail..."
            />
          </div>

          <button type="submit" className="btn-submit">
            Submit Ticket
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTicketModal;

