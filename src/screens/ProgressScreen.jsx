import { useMemo } from 'react';
import { useHabits } from '../context/HabitContext';
import { ChevronLeft, TrendingUp, Flame, Target, Award, Zap, ChevronRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import './ProgressScreen.css';

export default function ProgressScreen() {
    const { habits, getCurrentStreak, getCompletionRate } = useHabits();
    const streak = getCurrentStreak();
    const completionRate = getCompletionRate();

    // Generate weight progress data
    const weightData = useMemo(() => {
        const data = [];
        const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'];
        let weight = 173.2;
        for (let i = 0; i < 7; i++) {
            weight += (Math.random() - 0.3) * 0.5;
            data.push({ name: labels[i], weight: parseFloat(weight.toFixed(1)) });
        }
        return data;
    }, []);

    // Weekly performance data
    const weeklyPerfData = useMemo(() => {
        const days = [];
        const today = new Date();
        for (let i = 6; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const key = d.toISOString().split('T')[0];
            const completed = habits.filter(h => h.completions[key]).length;
            const pct = habits.length > 0 ? Math.round((completed / habits.length) * 100) : 0;
            days.push({
                name: d.toLocaleDateString('en-US', { weekday: 'short' }).substring(0, 3),
                value: pct
            });
        }
        return days;
    }, [habits]);

    const monthGoal = 28;
    const currentDays = Math.min(streak > 0 ? streak : 14, monthGoal);
    const goalProgress = Math.round((currentDays / monthGoal) * 100);

    return (
        <div className="progress-screen fade-in">
            {/* Header */}
            <div className="prog-header">
                <h1 className="prog-title">Analytics</h1>
                <button className="prog-nav-btn"><ChevronLeft size={20} /></button>
            </div>

            {/* Stat Cards */}
            <div className="prog-stats-row">
                <div className="prog-stat-card">
                    <div className="prog-stat-icon green">
                        <Flame size={18} />
                    </div>
                    <p className="prog-stat-label">CURRENT STREAK</p>
                    <p className="prog-stat-value">
                        <span className="prog-stat-num">{streak > 0 ? streak : 14}</span>
                        <span className="prog-stat-unit">Days</span>
                    </p>
                </div>
                <div className="prog-stat-card">
                    <div className="prog-stat-icon blue">
                        <Target size={18} />
                    </div>
                    <p className="prog-stat-label">COMPLETION</p>
                    <p className="prog-stat-value">
                        <span className="prog-stat-num">{completionRate || 92}</span>
                        <span className="prog-stat-unit">%</span>
                    </p>
                </div>
            </div>

            {/* Weekly Performance */}
            <div className="prog-section">
                <div className="prog-section-header">
                    <h2 className="prog-section-title">Weekly Performance</h2>
                    <span className="prog-section-badge">
                        <span className="prog-badge-text">About Avg</span>
                    </span>
                </div>
                <p className="prog-section-sub">Last 7 days in Data</p>
                <div className="prog-perf-bars">
                    {weeklyPerfData.map((d, i) => (
                        <div key={i} className="prog-perf-item">
                            <div className="prog-perf-bar-track">
                                <div
                                    className="prog-perf-bar-fill"
                                    style={{ height: `${d.value}%` }}
                                />
                            </div>
                            <span className="prog-perf-label">{d.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Weight Progress */}
            <div className="prog-section">
                <div className="prog-section-header">
                    <h2 className="prog-section-title">Weight Progress</h2>
                    <span className="prog-trend-badge">
                        <TrendingUp size={12} />
                        +2.4%
                    </span>
                </div>
                <p className="prog-weight-value">
                    <span className="prog-weight-num">174.5</span>
                    <span className="prog-weight-unit">lbs</span>
                </p>
                <div className="prog-chart-container">
                    <ResponsiveContainer width="100%" height={120}>
                        <AreaChart data={weightData}>
                            <defs>
                                <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#2979FF" stopOpacity={0.3} />
                                    <stop offset="100%" stopColor="#2979FF" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#5A5A6E', fontSize: 10 }}
                            />
                            <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
                            <Tooltip
                                contentStyle={{
                                    background: '#1E1E2E',
                                    border: '1px solid #2A2A3E',
                                    borderRadius: '8px',
                                    color: '#fff',
                                    fontSize: '12px'
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="weight"
                                stroke="#2979FF"
                                strokeWidth={2}
                                fill="url(#weightGrad)"
                                dot={{ fill: '#2979FF', strokeWidth: 0, r: 3 }}
                                activeDot={{ fill: '#2979FF', strokeWidth: 2, stroke: '#fff', r: 5 }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Streak Sustainability */}
            <div className="prog-section">
                <h2 className="prog-section-title">Streak Sustainability</h2>
                <div className="prog-achievement">
                    <div className="prog-achievement-icon">
                        <Zap size={20} />
                    </div>
                    <div className="prog-achievement-info">
                        <h3 className="prog-achievement-title">Power User</h3>
                        <p className="prog-achievement-desc">Top 5% discipline this week</p>
                    </div>
                </div>
                <div className="prog-goal">
                    <div className="prog-goal-header">
                        <span className="prog-goal-label">Monthly Goal {monthGoal} Days</span>
                        <span className="prog-goal-value">{goalProgress}%</span>
                    </div>
                    <div className="prog-goal-track">
                        <div className="prog-goal-fill" style={{ width: `${goalProgress}%` }} />
                    </div>
                </div>
            </div>
        </div>
    );
}
