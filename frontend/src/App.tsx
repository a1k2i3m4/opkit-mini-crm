import { Link, Navigate, Route, Routes } from 'react-router-dom';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TasksPage from './pages/TasksPage';

export default function App() {
    const isAuth = Boolean(localStorage.getItem('token'));

    return (
        <div style={{ padding: 24 }}>
            <h1>OpKit Mini CRM</h1>

            <nav style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
                <Link to="/tasks">Tasks</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Navigate to={isAuth ? '/tasks' : '/login'} />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/tasks" element={<TasksPage />} />
            </Routes>
        </div>
    );
}