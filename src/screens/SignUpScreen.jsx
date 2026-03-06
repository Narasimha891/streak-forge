import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { Eye, EyeOff, ChevronLeft, Check, X } from 'lucide-react';
import './SignUpScreen.css';

const PASSWORD_RULES = [
    { id: 'length', label: 'At least 8 characters', test: p => p.length >= 8 },
    { id: 'upper', label: 'One uppercase letter', test: p => /[A-Z]/.test(p) },
    { id: 'lower', label: 'One lowercase letter', test: p => /[a-z]/.test(p) },
    { id: 'number', label: 'One number', test: p => /[0-9]/.test(p) },
    { id: 'special', label: 'One special character (!@#$...)', test: p => /[^A-Za-z0-9]/.test(p) },
];

function getStrength(password) {
    if (!password) return { score: 0, label: '', color: '' };
    const passed = PASSWORD_RULES.filter(r => r.test(password)).length;
    if (passed <= 1) return { score: 1, label: 'Weak', color: '#FF5252' };
    if (passed <= 2) return { score: 2, label: 'Fair', color: '#FF9800' };
    if (passed <= 3) return { score: 3, label: 'Good', color: '#FFC107' };
    if (passed <= 4) return { score: 4, label: 'Strong', color: '#66BB6A' };
    return { score: 5, label: 'Very Strong', color: '#00E676' };
}

export default function SignUpScreen() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { register } = useUser();

    const strength = useMemo(() => getStrength(password), [password]);
    const allRulesPassed = PASSWORD_RULES.every(r => r.test(password));
    const passwordsMatch = password && confirmPassword && password === confirmPassword;
    const canSubmit = name.trim() && email.trim() && allRulesPassed && passwordsMatch;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!canSubmit) return;

        setError('');
        setLoading(true);

        setTimeout(() => {
            const result = register(name.trim(), email.trim(), password);
            if (result.success) {
                navigate('/home', { replace: true });
            } else {
                setError(result.error);
                setLoading(false);
            }
        }, 800);
    };

    return (
        <div className="signup-screen screen-no-nav">
            <div className="signup-bg-pattern" />

            <div className="signup-top-bar">
                <button className="signup-back" onClick={() => navigate('/login')} id="signup-back">
                    <ChevronLeft size={22} />
                </button>
            </div>

            <div className="signup-header fade-in">
                <h1 className="signup-title font-orbitron">Create Account</h1>
                <p className="signup-subtitle">Join StreakForge and start forging your habits</p>
            </div>

            {error && (
                <div className="signup-error slide-up">
                    <X size={14} />
                    <span>{error}</span>
                </div>
            )}

            <form className="signup-form slide-up" onSubmit={handleSubmit}>
                {/* Full Name */}
                <div className="signup-field">
                    <label className="signup-label">Full Name</label>
                    <input
                        type="text"
                        className="signup-input"
                        placeholder="John Doe"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        id="signup-name"
                    />
                </div>

                {/* Email */}
                <div className="signup-field">
                    <label className="signup-label">Email Address</label>
                    <input
                        type="email"
                        className="signup-input"
                        placeholder="name@example.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        id="signup-email"
                    />
                </div>

                {/* Password */}
                <div className="signup-field">
                    <label className="signup-label">Password</label>
                    <div className="signup-input-wrapper">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            className="signup-input"
                            placeholder="Create a strong password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            id="signup-password"
                        />
                        <button
                            type="button"
                            className="signup-eye"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>

                    {/* Strength Meter */}
                    {password && (
                        <div className="signup-strength">
                            <div className="signup-strength-bar">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div
                                        key={i}
                                        className={`signup-strength-segment ${i <= strength.score ? 'active' : ''}`}
                                        style={{ background: i <= strength.score ? strength.color : '' }}
                                    />
                                ))}
                            </div>
                            <span className="signup-strength-label" style={{ color: strength.color }}>
                                {strength.label}
                            </span>
                        </div>
                    )}

                    {/* Requirements Checklist */}
                    {password && (
                        <div className="signup-rules">
                            {PASSWORD_RULES.map(rule => {
                                const passed = rule.test(password);
                                return (
                                    <div key={rule.id} className={`signup-rule ${passed ? 'passed' : ''}`}>
                                        {passed ? <Check size={12} /> : <X size={12} />}
                                        <span>{rule.label}</span>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Confirm Password */}
                <div className="signup-field">
                    <label className="signup-label">Confirm Password</label>
                    <div className="signup-input-wrapper">
                        <input
                            type={showConfirm ? 'text' : 'password'}
                            className="signup-input"
                            placeholder="Re-enter your password"
                            value={confirmPassword}
                            onChange={e => setConfirmPassword(e.target.value)}
                            id="signup-confirm"
                        />
                        <button
                            type="button"
                            className="signup-eye"
                            onClick={() => setShowConfirm(!showConfirm)}
                        >
                            {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                    {confirmPassword && !passwordsMatch && (
                        <p className="signup-mismatch">Passwords do not match</p>
                    )}
                    {passwordsMatch && (
                        <p className="signup-match">Passwords match ✓</p>
                    )}
                </div>

                <button
                    type="submit"
                    className="signup-btn-primary"
                    disabled={!canSubmit || loading}
                    id="signup-submit"
                >
                    {loading ? (
                        <span className="signup-spinner" />
                    ) : (
                        'Create Account'
                    )}
                </button>
            </form>

            <div className="signup-footer slide-up">
                <p className="signup-login-text">
                    Already have an account?{' '}
                    <button
                        type="button"
                        className="signup-login-link"
                        onClick={() => navigate('/login')}
                    >
                        Sign In
                    </button>
                </p>
            </div>
        </div>
    );
}
