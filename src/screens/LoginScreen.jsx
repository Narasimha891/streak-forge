import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { Eye, EyeOff } from 'lucide-react';
import './LoginScreen.css';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useUser();

    const handleSignIn = (e) => {
        e.preventDefault();
        if (!email.trim() || !password.trim()) {
            setError('Please enter both email and password.');
            return;
        }
        setError('');
        setLoading(true);
        setTimeout(() => {
            const result = login(email, password);
            if (result.success) {
                navigate('/home', { replace: true });
            } else {
                setError(result.error);
                setLoading(false);
            }
        }, 800);
    };

    const handleGuest = () => {
        login(); // guest login
        navigate('/home', { replace: true });
    };

    return (
        <div className="login-screen screen-no-nav">
            <div className="login-bg-pattern" />

            <div className="login-header fade-in">
                <div className="login-icon">
                    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M24 4L28 12L36 8L32 16L40 20L32 24L36 32L28 28L24 36L20 28L12 32L16 24L8 20L16 16L12 8L20 12L24 4Z"
                            fill="url(#loginGrad)" stroke="#00E676" strokeWidth="1.5" />
                        <circle cx="24" cy="20" r="6" fill="#00E676" opacity="0.3" />
                        <path d="M21 20L23 22L27 18" stroke="#00E676" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <defs>
                            <linearGradient id="loginGrad" x1="8" y1="4" x2="40" y2="36">
                                <stop offset="0%" stopColor="#004D25" />
                                <stop offset="100%" stopColor="#00E676" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
                <h1 className="login-title font-orbitron">StreakForge</h1>
                <p className="login-subtitle">Forge your habits, track your progress.</p>
            </div>

            {error && (
                <div className="login-error slide-up">
                    <span>{error}</span>
                </div>
            )}

            <form className="login-form slide-up" onSubmit={handleSignIn}>
                <div className="login-field">
                    <label className="login-label">Email Address</label>
                    <input
                        type="email"
                        className="login-input"
                        placeholder="name@example.com"
                        value={email}
                        onChange={e => { setEmail(e.target.value); setError(''); }}
                        id="login-email"
                    />
                </div>

                <div className="login-field">
                    <div className="login-label-row">
                        <label className="login-label">Password</label>
                        <button type="button" className="login-forgot">Forgot?</button>
                    </div>
                    <div className="login-input-wrapper">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            className="login-input"
                            placeholder="••••••••"
                            value={password}
                            onChange={e => { setPassword(e.target.value); setError(''); }}
                            id="login-password"
                        />
                        <button
                            type="button"
                            className="login-eye"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                <button
                    type="submit"
                    className="login-btn-primary"
                    disabled={loading}
                    id="login-submit"
                >
                    {loading ? (
                        <span className="login-spinner" />
                    ) : (
                        'Sign In'
                    )}
                </button>

                <div className="login-divider">
                    <span className="login-divider-line" />
                    <span className="login-divider-text">OR CONTINUE WITH</span>
                    <span className="login-divider-line" />
                </div>

                <button type="button" className="login-btn-google" id="login-google">
                    <svg width="18" height="18" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    <span>Google</span>
                </button>
            </form>

            <div className="login-footer slide-up">
                <p className="login-create">
                    New to StreakForge? <button type="button" className="login-link" onClick={() => navigate('/signup')}>Create account</button>
                </p>
                <button type="button" className="login-guest" onClick={handleGuest}>
                    Continue as guest →
                </button>
            </div>
        </div>
    );
}
