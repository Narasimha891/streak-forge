import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LayoutGrid, Flame, Plus, Award, User } from 'lucide-react';
import AddHabitModal from './AddHabitModal';
import './BottomNav.css';

const NAV_ITEMS = [
    { path: '/home', icon: LayoutGrid, label: 'Dashboard' },
    { path: '/calendar', icon: Flame, label: 'Streaks' },
    { path: 'add', icon: Plus, label: '' },
    { path: '/progress', icon: Award, label: 'Awards' },
    { path: '/profile', icon: User, label: 'Profile' },
];

export default function BottomNav() {
    const location = useLocation();
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);

    return (
        <>
            <nav className="bottom-nav">
                <div className="bottom-nav-inner">
                    {NAV_ITEMS.map((item, i) => {
                        if (item.path === 'add') {
                            return (
                                <button
                                    key="add"
                                    className="bottom-nav-add"
                                    onClick={() => setShowModal(true)}
                                    id="nav-add"
                                >
                                    <Plus size={24} strokeWidth={2.5} />
                                </button>
                            );
                        }

                        const isActive = location.pathname === item.path;
                        const Icon = item.icon;
                        return (
                            <button
                                key={item.path}
                                className={`bottom-nav-item ${isActive ? 'active' : ''}`}
                                onClick={() => navigate(item.path)}
                                id={`nav-${item.label.toLowerCase()}`}
                            >
                                <Icon size={20} />
                                <span className="bottom-nav-label">{item.label}</span>
                            </button>
                        );
                    })}
                </div>
            </nav>
            {showModal && <AddHabitModal onClose={() => setShowModal(false)} />}
        </>
    );
}
