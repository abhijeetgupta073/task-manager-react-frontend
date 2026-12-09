import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { djangoApi } from '../api/client';

export default function ProjectDetailsPage({ user }) {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [error, setError] = useState('');

  const fetchDetails = async () => {
    setError('');
    const [syncResult, projectResult] = await Promise.allSettled([
      djangoApi.post('/tasks/sync-overdue/'),
      api.get(`/projects/${id}`),
    ]);

    if (projectResult.status === 'fulfilled') {
      setProject(projectResult.value.data.data);
    } else {
      setError('Failed to load project details from the Laravel API.');
      return;
    }

    if (syncResult.status === 'rejected') {
      setError('Django overdue service is unavailable; task statuses may be stale.');
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  const handleStatusChange = async (taskId, nextStatus) => {
    setError('');
    try {
      await api.patch(`/tasks/${taskId}/status`, { status: nextStatus });
      fetchDetails();
    } catch (err) {
      const msg =
        err.response?.data?.errors?.status?.[0] ||
        err.response?.data?.message ||
        'Status update blocked.';
      setError(msg);
    }
  };

  if (!project) {
    return <div className="container">Loading project...</div>;
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Link to="/projects">&larr; Back to Projects</Link>
          <h2 style={{ marginBottom: 4 }}>{project.name}</h2>
          <p style={{ color: '#4b5563', marginTop: 0 }}>{project.description}</p>
        </div>

        {user?.role === 'admin' && (
          <Link to={`/projects/${id}/tasks/new`}>
            <button>+ Create Task</button>
          </Link>
        )}
      </div>

      {error && <div className="error">{error}</div>}

      <div className="card">
        <h3>Tasks</h3>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Assigned To</th>
              <th>Priority</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {(project.tasks || []).map((task) => {
              const isOverdue = task.status === 'OVERDUE';
              const canUserEdit = user?.role === 'admin' || task.assigned_to === user?.id;

              return (
                <tr key={task.id}>
                  <td>
                    <strong>{task.title}</strong>
                    <div style={{ fontSize: 12, color: '#6b7280' }}>{task.description}</div>
                  </td>
                  <td>{task.assignee?.name || 'Unassigned'}</td>
                  <td>{task.priority}</td>
                  <td>{task.due_date || '-'}</td>
                  <td>
                    <span className={`badge ${task.status}`}>{task.status}</span>
                  </td>
                  <td>
                    {canUserEdit ? (
                      <select
                        value={task.status}
                        onChange={(e) => handleStatusChange(task.id, e.target.value)}
                        style={{ marginBottom: 0, width: 150 }}
                      >
                        <option value="TODO">TODO</option>
                        <option value="IN_PROGRESS" disabled={isOverdue}>
                          IN_PROGRESS
                        </option>
                        <option
                          value="DONE"
                          disabled={isOverdue && user?.role !== 'admin'}
                        >
                          DONE
                        </option>
                        {isOverdue && <option value="OVERDUE">OVERDUE</option>}
                      </select>
                    ) : (
                      <span style={{ fontSize: 12, color: '#6b7280' }}>Read-only</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
