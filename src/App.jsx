import React, { useState } from 'react';
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import ProjectsListPage from './pages/ProjectsListPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import CreateTaskPage from './pages/CreateTaskPage';

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <>
      <header className="topbar">
        <Link to="/projects">Task & Project Manager</Link>
        {user && (
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', fontSize: 14 }}>
            <span>
              {user.name} ({user.role})
            </span>
            <button className="secondary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </header>

      <Routes>
        <Route path="/login" element={<LoginPage onLogin={setUser} />} />
        <Route
          path="/projects"
          element={user ? <ProjectsListPage user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/projects/:id"
          element={user ? <ProjectDetailsPage user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/projects/:id/tasks/new"
          element={
            user && user.role === 'admin' ? <CreateTaskPage /> : <Navigate to="/projects" />
          }
        />
        <Route path="*" element={<Navigate to={user ? '/projects' : '/login'} />} />
      </Routes>
    </>
  );
}
