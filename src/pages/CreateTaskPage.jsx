import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/client';

export default function CreateTaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [dueDate, setDueDate] = useState('');
  const [assignedTo, setAssignedTo] = useState('2'); // Default seeded user id
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await api.post('/tasks', {
        project_id: Number(id),
        title,
        description,
        priority,
        due_date: dueDate || null,
        assigned_to: assignedTo ? Number(assignedTo) : null,
      });
      navigate(`/projects/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create task.');
    }
  };

  return (
    <div className="container" style={{ maxWidth: 540 }}>
      <Link to={`/projects/${id}`}>&larr; Back to Project</Link>
      <div className="card" style={{ marginTop: 12 }}>
        <h2>Create & Assign Task</h2>
        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label>Task Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Implement API rate limiting"
            required
          />

          <label>Description</label>
          <textarea
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <label>Priority</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>

          <label>Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <label>Assign To (User ID)</label>
          <input
            type="number"
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
            placeholder="Enter user ID (e.g., 2)"
          />

          <button type="submit">Create Task</button>
        </form>
      </div>
    </div>
  );
}
