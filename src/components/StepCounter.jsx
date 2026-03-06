import { useState, useEffect, useRef, useCallback } from 'react';
import { Footprints } from 'lucide-react';
import './StepCounter.css';

const STEP_GOAL = 10000;
const STORAGE_KEY = 'streakforge-steps';

function getTodayKey() {
    return new Date().toISOString().split('T')[0];
}

function getSavedSteps() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
        return data[getTodayKey()] || 0;
    } catch {
        return 0;
    }
}

function saveSteps(count) {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
        data[getTodayKey()] = count;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch { /* ignore */ }
}

export default function StepCounter() {
    const [steps, setSteps] = useState(getSavedSteps);
    const [tracking, setTracking] = useState(false);
    const [supported, setSupported] = useState(true);

    const lastAccel = useRef({ x: 0, y: 0, z: 0 });
    const lastStepTime = useRef(0);
    const currentDateRef = useRef(getTodayKey());

    useEffect(() => {
        saveSteps(steps);
    }, [steps]);

    // Auto-reset at midnight — check every 30 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            const now = getTodayKey();
            if (now !== currentDateRef.current) {
                currentDateRef.current = now;
                setSteps(0);
            }
        }, 30000);
        return () => clearInterval(interval);
    }, []);

    const handleMotion = useCallback((event) => {
        const accel = event.accelerationIncludingGravity;
        if (!accel) return;

        const { x, y, z } = accel;
        const prev = lastAccel.current;

        const delta = Math.sqrt(
            Math.pow(x - prev.x, 2) +
            Math.pow(y - prev.y, 2) +
            Math.pow(z - prev.z, 2)
        );

        lastAccel.current = { x, y, z };

        const now = Date.now();
        if (delta > 6 && now - lastStepTime.current > 300) {
            lastStepTime.current = now;
            setSteps(prev => prev + 1);
        }
    }, []);

    // Auto-start on mount
    useEffect(() => {
        if (!window.DeviceMotionEvent) {
            setSupported(false);
            return;
        }

        if (typeof DeviceMotionEvent.requestPermission === 'function') {
            DeviceMotionEvent.requestPermission()
                .then(state => {
                    if (state === 'granted') {
                        window.addEventListener('devicemotion', handleMotion);
                        setTracking(true);
                    } else {
                        setSupported(false);
                    }
                })
                .catch(() => setSupported(false));
        } else {
            window.addEventListener('devicemotion', handleMotion);
            setTracking(true);
        }

        return () => {
            window.removeEventListener('devicemotion', handleMotion);
        };
    }, [handleMotion]);

    const progress = Math.min(steps / STEP_GOAL, 1);
    const circumference = 2 * Math.PI * 54;
    const strokeDashoffset = circumference - progress * circumference;
    const percentage = Math.round(progress * 100);

    return (
        <div className="step-counter-card">
            <div className="step-counter-glow" />

            <div className="step-counter-left">
                <div className="step-counter-ring-container">
                    <svg className="step-counter-ring" viewBox="0 0 120 120">
                        <circle
                            cx="60" cy="60" r="54"
                            fill="none"
                            stroke="rgba(255,255,255,0.06)"
                            strokeWidth="8"
                        />
                        <circle
                            cx="60" cy="60" r="54"
                            fill="none"
                            stroke="url(#stepGrad)"
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            transform="rotate(-90 60 60)"
                            className="step-counter-progress"
                        />
                        <defs>
                            <linearGradient id="stepGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#00E676" />
                                <stop offset="100%" stopColor="#00C853" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div className="step-counter-ring-inner">
                        <Footprints size={18} className="step-counter-icon" />
                        <span className="step-counter-percent font-orbitron">{percentage}%</span>
                    </div>
                </div>
            </div>

            <div className="step-counter-right">
                <div className="step-counter-header">
                    <h3 className="step-counter-title">Steps Today</h3>
                    {tracking && <span className="step-counter-live-dot" />}
                </div>

                <div className="step-counter-numbers">
                    <span className="step-counter-value font-orbitron">
                        {steps.toLocaleString()}
                    </span>
                    <span className="step-counter-goal">/ {STEP_GOAL.toLocaleString()}</span>
                </div>

                {!supported && (
                    <p className="step-counter-unsupported">
                        Motion sensor not available on this device
                    </p>
                )}

                {tracking && (
                    <p className="step-counter-tracking">Auto-tracking · resets at midnight</p>
                )}
            </div>
        </div>
    );
}
