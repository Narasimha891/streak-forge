import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import './SplashScreen.css';

export default function SplashScreen() {
    const [progress, setProgress] = useState(0);
    const navigate = useNavigate();
    const { isLoggedIn } = useUser();

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + Math.random() * 15 + 5;
            });
        }, 150);

        const timeout = setTimeout(() => {
            navigate(isLoggedIn ? '/home' : '/login', { replace: true });
        }, 2800);

        return () => {
            clearInterval(interval);
            clearTimeout(timeout);
        };
    }, [navigate, isLoggedIn]);

    return (
        <div className="splash-screen screen-no-nav">
            <div className="splash-bg-glow" />

            <div className="splash-content">
                <div className="splash-icon-wrapper">
                    <div className="splash-icon-glow" />
                    <div className="splash-icon">
                        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M24 4L28 12L36 8L32 16L40 20L32 24L36 32L28 28L24 36L20 28L12 32L16 24L8 20L16 16L12 8L20 12L24 4Z"
                                fill="url(#iconGrad)" stroke="#00E676" strokeWidth="1.5" />
                            <circle cx="24" cy="20" r="6" fill="#00E676" opacity="0.3" />
                            <path d="M21 20L23 22L27 18" stroke="#00E676" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <defs>
                                <linearGradient id="iconGrad" x1="8" y1="4" x2="40" y2="36">
                                    <stop offset="0%" stopColor="#004D25" />
                                    <stop offset="50%" stopColor="#00802B" />
                                    <stop offset="100%" stopColor="#00E676" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                </div>

                <h1 className="splash-title font-orbitron">StreakForge</h1>
                <p className="splash-tagline font-orbitron">FORGE YOUR DISCIPLINE</p>
            </div>

            <div className="splash-footer">
                <div className="splash-loading">
                    <span className="splash-loading-text font-orbitron">
                        INITIALIZING FORGE...
                    </span>
                    <span className="splash-loading-percent font-orbitron">
                        {Math.min(Math.round(progress), 100)}%
                    </span>
                </div>
                <div className="splash-progress-track">
                    <div
                        className="splash-progress-bar"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                </div>
                <p className="splash-version font-orbitron">v 1.4.0 — BUILT FOR PERFORMANCE</p>
            </div>
        </div>
    );
}
