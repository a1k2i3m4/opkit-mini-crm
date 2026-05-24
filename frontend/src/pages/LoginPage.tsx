import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { api } from '../api/client';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const response = await api.post('/auth/login', {
                email,
                password,
            });

            localStorage.setItem('token', response.data.accessToken);

            alert('Login success');
            navigate('/tasks');
        } catch (error) {
            console.error(error);
            alert('Login failed');
        }
    };

    return (
        <div className="auth-layout">
            <div className="auth-card">
                <span className="section-chip">sign in</span>
                <h2>Login</h2>
                <p className="section-copy">Войди в систему, чтобы открыть задачи.</p>

                <div className="field-group">
                    <label htmlFor="login-email">Email</label>
                    <input
                        id="login-email"
                        placeholder="manager@opkit.dev"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="field-group">
                    <label htmlFor="login-password">Password</label>
                    <input
                        id="login-password"
                        placeholder="Введите пароль"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button className="primary-button" onClick={handleLogin}>
                    Login
                </button>
            </div>

            <div className="side-note">
                <h3>Доступ</h3>
                <p>После входа откроется страница с задачами и статусами.</p>
            </div>
        </div>
    );
}
