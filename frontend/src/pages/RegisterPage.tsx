import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { api } from '../api/client';

export default function RegisterPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = async () => {
        try {
            await api.post('/auth/register', {
                email,
                password,
            });

            alert('Register success');
            navigate('/login');
        } catch (error) {
            console.error(error);
            alert('Register failed');
        }
    };

    return (
        <div className="auth-layout">
            <div className="auth-card">
                <span className="section-chip alt">new user</span>
                <h2>Register</h2>
                <p className="section-copy">Создай аккаунт, чтобы потом зайти в систему.</p>

                <div className="field-group">
                    <label htmlFor="register-email">Email</label>
                    <input
                        id="register-email"
                        placeholder="new.user@opkit.dev"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="field-group">
                    <label htmlFor="register-password">Password</label>
                    <input
                        id="register-password"
                        placeholder="Минимум что-то"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button className="primary-button secondary" onClick={handleRegister}>
                    Register
                </button>
            </div>

            <div className="side-note orange">
                <h3>Регистрация</h3>
                <p>После создания аккаунта можно перейти на логин и открыть доску задач.</p>
            </div>
        </div>
    );
}
