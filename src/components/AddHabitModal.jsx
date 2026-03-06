import { useState } from 'react';
import { useHabits } from '../context/HabitContext';
import { X, Dumbbell, Footprints, Moon, Book, Code, Sunrise, Beef, Heart, Droplets, Brain } from 'lucide-react';
import './AddHabitModal.css';

const ICONS = [
    { key: 'dumbbell', Icon: Dumbbell },
    { key: 'footprints', Icon: Footprints },
    { key: 'moon', Icon: Moon },
    { key: 'book-open', Icon: Book },
    { key: 'code', Icon: Code },
    { key: 'sunrise', Icon: Sunrise },
    { key: 'beef', Icon: Beef },
    { key: 'heart', Icon: Heart },
    { key: 'droplets', Icon: Droplets },
    { key: 'brain', Icon: Brain },
];

const COLORS = ['#00E676', '#2979FF', '#FF9100', '#7C4DFF', '#FF1744', '#00E5FF', '#FFD600', '#FF4081'];

const FREQUENCIES = ['Daily', 'Weekdays', 'Weekends', 'Custom'];
const TIMES = ['Morning', 'Afternoon', 'Evening', 'Anytime'];

export default function AddHabitModal({ onClose }) {
    const { addHabit } = useHabits();
    const [name, setName] = useState('');
    const [selectedIcon, setSelectedIcon] = useState('dumbbell');
    const [selectedColor, setSelectedColor] = useState('#00E676');
    const [frequency, setFrequency] = useState('Daily');
    const [timeOfDay, setTimeOfDay] = useState('Morning');

    const handleAdd = () => {
        if (!name.trim()) return;
        addHabit({
            name: name.trim(),
            icon: selectedIcon,
            color: selectedColor,
            description: `${frequency} · ${timeOfDay}`,
            target: '',
            frequency: frequency.toLowerCase(),
            timeOfDay: timeOfDay.toLowerCase(),
        });
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content slide-up" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">New Habit</h2>
                    <button className="modal-close" onClick={onClose} id="modal-close">
                        <X size={20} />
                    </button>
                </div>

                <div className="modal-field">
                    <label className="modal-label">Habit Name</label>
                    <input
                        className="modal-input"
                        placeholder="e.g., Morning Run"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        autoFocus
                        id="habit-name-input"
                    />
                </div>

                <div className="modal-field">
                    <label className="modal-label">Icon</label>
                    <div className="modal-icon-grid">
                        {ICONS.map(({ key, Icon }) => (
                            <button
                                key={key}
                                className={`modal-icon-btn ${selectedIcon === key ? 'selected' : ''}`}
                                style={selectedIcon === key ? { borderColor: selectedColor, background: `${selectedColor}15` } : {}}
                                onClick={() => setSelectedIcon(key)}
                            >
                                <Icon size={18} style={selectedIcon === key ? { color: selectedColor } : {}} />
                            </button>
                        ))}
                    </div>
                </div>

                <div className="modal-field">
                    <label className="modal-label">Color</label>
                    <div className="modal-color-grid">
                        {COLORS.map(color => (
                            <button
                                key={color}
                                className={`modal-color-btn ${selectedColor === color ? 'selected' : ''}`}
                                style={{ background: color }}
                                onClick={() => setSelectedColor(color)}
                            >
                                {selectedColor === color && (
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="modal-field">
                    <label className="modal-label">Frequency</label>
                    <div className="modal-pills">
                        {FREQUENCIES.map(f => (
                            <button
                                key={f}
                                className={`modal-pill ${frequency === f ? 'selected' : ''}`}
                                onClick={() => setFrequency(f)}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="modal-field">
                    <label className="modal-label">Time of Day</label>
                    <div className="modal-pills">
                        {TIMES.map(t => (
                            <button
                                key={t}
                                className={`modal-pill ${timeOfDay === t ? 'selected' : ''}`}
                                onClick={() => setTimeOfDay(t)}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                <button className="modal-add-btn" onClick={handleAdd} id="modal-add-habit">
                    Create Habit
                </button>
            </div>
        </div>
    );
}
