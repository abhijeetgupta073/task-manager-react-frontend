import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';

export default function ProjectsListPage({ user }) {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const loadProjects = async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data.data || []);
    } catch (err) {
      setError('Could not load projects.');
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleCreateProject = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/projects', { name, description });
      setName('');
      setDescription('');
      loadProjects();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create project.');
    }
  };

  return (
    <div className="container">
      <h2>Projects</h2>
      {error && <div className="error">{error}</div>}

      {/* Admin-only quick project creation form */}
      {user?.role === 'admin' && (
        <div className="card">
          <h3>Create New Project</h3>
          <form onSubmit={handleCreateProject}>
            <label>Project Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Customer Billing Portal"
              required
            />
            <label>Description</label>
            <textarea
              rows="2"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short project summary"
            />
            <button type="submit">Add Project</button>
          </form>
        </div>
      )}

      <div className="grid">
        {projects.map((project) => (
          <div className="card" key={project.id}>
            <h3 style={{ marginTop: 0 }}>{project.name}</h3>
            <p style={{ color: '#4b5563', fontSize: 14 }}>
              {project.description || 'No description provided.'}
            </p>
            <p style={{ fontSize: 13, color: '#6b7280' }}>
              Tasks: {project.tasks?.length || 0}
            </p>
            <Link to={`/projects/${project.id}`}>
              <button>Open Project & Tasks</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
