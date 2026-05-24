import { NavLink, Navigate, Route, Routes } from 'react-router-dom';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TasksPage from './pages/TasksPage';

export default function App() {
    const isAuth = Boolean(localStorage.getItem('token'));

    return (
        <div className="app-shell">
            <div className="app-noise" />

            <main className="app-frame">
                <section className="app-hero">
                    <div>
                        <p className="eyebrow">mini crm</p>
                        <h1>OpKit Mini CRM</h1>
                        <p className="hero-copy">
                            Простая доска задач с логином, регистрацией и обновлением статусов.
                        </p>
                    </div>

                    <div className="hero-badge">
                        <span className={isAuth ? 'status-pill success' : 'status-pill'}>
                            {isAuth ? 'Authorized' : 'Guest'}
                        </span>
                    </div>
                </section>

                <nav className="top-nav">
                    <NavLink
                        to="/login"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                        Login
                    </NavLink>
                    <NavLink
                        to="/register"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                        Register
                    </NavLink>
                    <NavLink
                        to="/tasks"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                        Tasks
                    </NavLink>
                </nav>

                <section className="page-card">
                    <Routes>
                        <Route path="/" element={<Navigate to={isAuth ? '/tasks' : '/login'} />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/tasks" element={<TasksPage />} />
                    </Routes>
                </section>
            </main>
        </div>
    );
}
