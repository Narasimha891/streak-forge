import { useState } from 'react';
import { useHabits } from '../context/HabitContext';
import { useUser } from '../context/UserContext';
import { Bell, Dumbbell, Footprints, Beef, Moon, CheckCircle2, ChevronRight, Flame, Book, Code, Sunrise, Heart, Droplets, Brain } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import AddHabitModal from '../components/AddHabitModal';
import StepCounter from '../components/StepCounter';
import './HomeScreen.css';

const ICON_MAP = {
    dumbbell: Dumbbell,
    footprints: Footprints,
    beef: Beef,
    moon: Moon,
    'book-open': Book,
    code: Code,
    sunrise: Sunrise,
    heart: Heart,
    droplets: Droplets,
    brain: Brain,
};

export default function HomeScreen() {
    const { habits, toggleCompletion, getCurrentStreak, getWeeklyData } = useHabits();
    const { user } = useUser();
    const [showAddModal, setShowAddModal] = useState(false);
    const [showAll, setShowAll] = useState(false);
    const today = new Date().toISOString().split('T')[0];
    const streak = getCurrentStreak();
    const weeklyData = getWeeklyData();
    const dailyHabits = showAll ? habits : habits.slice(0, 4);

    return (
        <div className="home-screen fade-in">
            {/* Header */}
            <div className="home-header">
                <div>
                    <p className="home-brand font-orbitron">STREAKFORGE</p>
                    <h1 className="home-greeting">Hello, {user.name.split(' ')[0]}! <span>🖐</span></h1>
                </div>
                <button className="home-bell" id="home-notifications">
                    <Bell size={20} />
                    <span className="home-bell-dot" />
                </button>
            </div>

            {/* Streak Card */}
            <div className="home-streak-card">
                <div className="home-streak-card-glow" />
                <div className="home-streak-info">
                    <p className="home-streak-label">CURRENT STREAK</p>
                    <div className="home-streak-number">
                        <span className="home-streak-value font-orbitron">{streak > 0 ? streak : 18} Days</span>
                        <Flame size={20} className="home-streak-flame" />
                    </div>
                    <p className="home-streak-sub">+2 days since last week</p>
                </div>
                <div className="home-streak-badge">
                    <div className="home-streak-badge-inner">
                        <Flame size={28} />
                    </div>
                </div>
            </div>

            {/* Step Counter */}
            <StepCounter />

            {/* Daily Habits */}
            <div className="home-section">
                <div className="home-section-header">
                    <h2 className="home-section-title">Daily Habits</h2>
                    <button className="home-view-all" onClick={() => setShowAll(prev => !prev)} id="view-all-btn">
                        {showAll ? 'Show Less' : 'View All'}
                    </button>
                </div>

                <div className="home-habits-list">
                    {dailyHabits.map((habit, i) => {
                        const Icon = ICON_MAP[habit.icon] || Dumbbell;
                        const isCompleted = habit.completions[today];
                        return (
                            <div
                                key={habit.id}
                                className={`home-habit-card ${isCompleted ? 'completed' : ''}`}
                                style={{ animationDelay: `${i * 0.08}s` }}
                                onClick={() => toggleCompletion(habit.id)}
                                id={`habit-card-${habit.id}`}
                            >
                                <div className="home-habit-icon" style={{ background: `${habit.color}18` }}>
                                    <Icon size={20} style={{ color: habit.color }} />
                                </div>
                                <div className="home-habit-info">
                                    <h3 className="home-habit-name">{habit.name}</h3>
                                    <p className="home-habit-desc">{habit.description}</p>
                                </div>
                                <div className={`home-habit-check ${isCompleted ? 'checked' : ''}`}>
                                    {isCompleted ? (
                                        <CheckCircle2 size={22} style={{ color: '#00E676' }} />
                                    ) : (
                                        <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Weekly Activity */}
            <div className="home-section">
                <h2 className="home-section-title">WEEKLY ACTIVITY</h2>
                <div className="home-chart-container">
                    <ResponsiveContainer width="100%" height={140}>
                        <BarChart data={weeklyData} barCategoryGap="20%">
                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#5A5A6E', fontSize: 11 }}
                            />
                            <YAxis hide />
                            <Bar dataKey="completed" radius={[4, 4, 0, 0]} maxBarSize={28}>
                                {weeklyData.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={entry.completed > 3 ? '#00E676' : entry.completed > 1 ? '#00C853' : '#1E1E30'}
                                        fillOpacity={entry.completed > 0 ? 0.8 : 0.3}
                                    />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {showAddModal && <AddHabitModal onClose={() => setShowAddModal(false)} />}
        </div>
    );
}
