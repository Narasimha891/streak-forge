import { createContext, useContext, useState, useEffect } from 'react';

const HabitContext = createContext();

const DEFAULT_HABITS = [
    {
        id: '1',
        name: 'Gym Session',
        icon: 'dumbbell',
        color: '#00E676',
        description: 'Strength Training',
        target: '1h 30min',
        frequency: 'daily',
        timeOfDay: 'morning',
        completions: {}
    },
    {
        id: '2',
        name: '12k Steps',
        icon: 'footprints',
        color: '#2979FF',
        description: '9,461 / 12,000 steps',
        target: '12,000 steps',
        frequency: 'daily',
        timeOfDay: 'afternoon',
        completions: {}
    },
    {
        id: '3',
        name: 'Protein Intake',
        icon: 'beef',
        color: '#FF9100',
        description: '45g / 180g protein',
        target: '180g protein',
        frequency: 'daily',
        timeOfDay: 'morning',
        completions: {}
    },
    {
        id: '4',
        name: 'Sleep 7h',
        icon: 'moon',
        color: '#7C4DFF',
        description: 'Target: minimum 07:00 of rest',
        target: '7 hours',
        frequency: 'daily',
        timeOfDay: 'evening',
        completions: {}
    },
    {
        id: '5',
        name: 'Morning Workout',
        icon: 'sunrise',
        color: '#FF9100',
        description: '30 min exercise',
        target: '30 min',
        frequency: 'daily',
        timeOfDay: 'morning',
        completions: {}
    },
    {
        id: '6',
        name: 'Read 20 Pages',
        icon: 'book-open',
        color: '#2979FF',
        description: 'Daily reading goal',
        target: '20 pages',
        frequency: 'daily',
        timeOfDay: 'evening',
        completions: {}
    },
    {
        id: '7',
        name: 'Code for 1 Hour',
        icon: 'code',
        color: '#00E676',
        description: 'Programming practice',
        target: '1 hour',
        frequency: 'daily',
        timeOfDay: 'afternoon',
        completions: {}
    }
];

// Generate some sample completion data for demo
function generateSampleData(habits) {
    const today = new Date();
    const updated = habits.map(h => {
        const completions = { ...h.completions };
        for (let i = 1; i <= 30; i++) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const key = d.toISOString().split('T')[0];
            completions[key] = Math.random() > 0.25;
        }
        return { ...h, completions };
    });
    return updated;
}

export function HabitProvider({ children }) {
    const [habits, setHabits] = useState(() => {
        const stored = localStorage.getItem('streakforge-habits');
        if (stored) return JSON.parse(stored);
        return generateSampleData(DEFAULT_HABITS);
    });

    useEffect(() => {
        localStorage.setItem('streakforge-habits', JSON.stringify(habits));
    }, [habits]);

    const toggleCompletion = (habitId, date) => {
        const dateKey = date || new Date().toISOString().split('T')[0];
        setHabits(prev => prev.map(h => {
            if (h.id !== habitId) return h;
            return {
                ...h,
                completions: {
                    ...h.completions,
                    [dateKey]: !h.completions[dateKey]
                }
            };
        }));
    };

    const addHabit = (habit) => {
        setHabits(prev => [...prev, { ...habit, id: Date.now().toString(), completions: {} }]);
    };

    const deleteHabit = (habitId) => {
        setHabits(prev => prev.filter(h => h.id !== habitId));
    };

    const getCurrentStreak = () => {
        let streak = 0;
        const today = new Date();
        for (let i = 0; i < 365; i++) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const key = d.toISOString().split('T')[0];
            const allCompleted = habits.slice(0, 4).every(h => h.completions[key]);
            if (allCompleted) streak++;
            else if (i > 0) break;
        }
        return streak;
    };

    const getCompletionRate = () => {
        let total = 0, completed = 0;
        const today = new Date();
        for (let i = 0; i < 30; i++) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const key = d.toISOString().split('T')[0];
            habits.forEach(h => {
                total++;
                if (h.completions[key]) completed++;
            });
        }
        return total > 0 ? Math.round((completed / total) * 100) : 0;
    };

    const getWeeklyData = () => {
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const today = new Date();
        const dayOfWeek = today.getDay();
        const monday = new Date(today);
        monday.setDate(today.getDate() - ((dayOfWeek + 6) % 7));

        return days.map((name, i) => {
            const d = new Date(monday);
            d.setDate(monday.getDate() + i);
            const key = d.toISOString().split('T')[0];
            const completed = habits.filter(h => h.completions[key]).length;
            return { name, completed, total: habits.length };
        });
    };

    const getDayStatus = (dateKey) => {
        const completed = habits.filter(h => h.completions[dateKey]).length;
        const total = habits.length;
        if (completed === total) return 'complete';
        if (completed > 0) return 'partial';
        return 'missed';
    };

    return (
        <HabitContext.Provider value={{
            habits,
            toggleCompletion,
            addHabit,
            deleteHabit,
            getCurrentStreak,
            getCompletionRate,
            getWeeklyData,
            getDayStatus
        }}>
            {children}
        </HabitContext.Provider>
    );
}

export function useHabits() {
    const context = useContext(HabitContext);
    if (!context) throw new Error('useHabits must be used within HabitProvider');
    return context;
}
