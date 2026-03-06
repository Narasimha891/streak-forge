import { useState, useMemo } from 'react';
import { useHabits } from '../context/HabitContext';
import { Plus, ChevronLeft, ChevronRight, CheckCircle2, Flame, Award } from 'lucide-react';
import './CalendarScreen.css';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function CalendarScreen() {
    const { habits, getDayStatus } = useHabits();
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [viewMonth, setViewMonth] = useState(new Date().getMonth());
    const [viewYear, setViewYear] = useState(new Date().getFullYear());

    const selectedKey = selectedDate.toISOString().split('T')[0];

    const calendarDays = useMemo(() => {
        const firstDay = new Date(viewYear, viewMonth, 1).getDay();
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        const days = [];
        for (let i = 0; i < firstDay; i++) days.push(null);
        for (let i = 1; i <= daysInMonth; i++) {
            const d = new Date(viewYear, viewMonth, i);
            const key = d.toISOString().split('T')[0];
            days.push({ day: i, date: d, key, status: getDayStatus(key) });
        }
        return days;
    }, [viewMonth, viewYear, habits, getDayStatus]);

    const prevMonth = () => {
        if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
        else setViewMonth(m => m - 1);
    };

    const nextMonth = () => {
        if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
        else setViewMonth(m => m + 1);
    };

    const dayCompletedHabits = habits.filter(h => h.completions[selectedKey]);
    const dayCompletionPercent = habits.length > 0 ? Math.round((dayCompletedHabits.length / habits.length) * 100) : 0;

    // Calculate streak day
    let streakDay = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const key = d.toISOString().split('T')[0];
        const st = getDayStatus(key);
        if (st === 'complete' || st === 'partial') streakDay++;
        else break;
    }

    return (
        <div className="calendar-screen fade-in">
            {/* Header */}
            <div className="cal-header">
                <div>
                    <h1 className="cal-title">Activity</h1>
                    <p className="cal-subtitle">Keep it up, details going</p>
                </div>
                <button className="cal-add-btn" id="cal-add">
                    <Plus size={20} />
                </button>
            </div>

            {/* Month Navigation */}
            <div className="cal-month-nav">
                <button onClick={prevMonth} className="cal-nav-btn" id="cal-prev"><ChevronLeft size={20} /></button>
                <h2 className="cal-month-label">{MONTHS[viewMonth]} {viewYear}</h2>
                <button onClick={nextMonth} className="cal-nav-btn" id="cal-next"><ChevronRight size={20} /></button>
            </div>

            {/* Calendar Grid */}
            <div className="cal-grid">
                {DAYS.map((d, i) => (
                    <div key={`h-${i}`} className="cal-day-header">{d}</div>
                ))}
                {calendarDays.map((item, i) => (
                    <div key={`d-${i}`} className="cal-day-cell">
                        {item && (
                            <button
                                className={`cal-day-btn ${item.status} ${item.key === selectedKey ? 'selected' : ''}`}
                                onClick={() => setSelectedDate(item.date)}
                                id={`cal-day-${item.day}`}
                            >
                                {item.day}
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {/* Day Details */}
            <div className="cal-details">
                <h3 className="cal-details-title font-orbitron">
                    DAY DETAILS: {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase()}
                </h3>

                <div className="cal-details-row">
                    <div className="cal-detail-item">
                        <span className="cal-detail-label">Status</span>
                        <span className={`cal-detail-badge ${getDayStatus(selectedKey)}`}>
                            {getDayStatus(selectedKey) === 'complete' ? 'Success' : getDayStatus(selectedKey) === 'partial' ? 'Partial' : 'Missed'}
                        </span>
                    </div>
                    <div className="cal-detail-item">
                        <span className="cal-detail-label">Streak Day</span>
                        <div className="cal-streak-pill">
                            <Flame size={14} className="cal-streak-icon" />
                            <span className="cal-streak-num">{streakDay}</span>
                        </div>
                    </div>
                </div>

                {/* Habit Completion */}
                <div className="cal-completion">
                    <div className="cal-completion-header">
                        <span className="cal-completion-label">Habit Completion</span>
                        <span className="cal-completion-percent" style={{ color: dayCompletionPercent === 100 ? '#00E676' : '#FF9100' }}>
                            {dayCompletionPercent}%
                        </span>
                    </div>
                    <div className="cal-habits-checklist">
                        {habits.slice(4, 7).map(h => (
                            <div key={h.id} className="cal-habit-item">
                                <CheckCircle2
                                    size={16}
                                    style={{ color: h.completions[selectedKey] ? '#00E676' : 'var(--text-muted)' }}
                                />
                                <span className={h.completions[selectedKey] ? 'completed' : ''}>{h.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
