
import { useState } from 'react';
import { loginUser } from './services/api';
import './Login.css';

function Login({ onLogin, onShowRegister }) {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setLoading(true);

        try {
            const result = await loginUser({
                email,
                password
            });

            // Notify App that login succeeded
            onLogin(result.user);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-card">

                <h1>Welcome Back</h1>

                <p>
                    Login to your College Management System
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && (
                        <p className="login-error">
                            {error}
                        </p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>

                </form>

                <p>
                    Don't have an account?{' '}
                    <span
                        onClick={onShowRegister}
                        style={{
                            color: 'blue',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}
                    >
                        Create Account
                    </span>
                </p>

            </div>

        </div>
    );
}

export default Login;
