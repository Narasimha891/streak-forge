import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { ChevronLeft, Share2, Moon, Bell, Globe, User, LogOut, ChevronRight, Flame, Award, Check, X, ListChecks } from 'lucide-react';
import './ProfileScreen.css';

const LANGUAGES = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
    { code: 'mr', name: 'Marathi', native: 'मराठी' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা' },
    { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
    { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
    { code: 'ur', name: 'Urdu', native: 'اردو' },
    { code: 'es', name: 'Spanish', native: 'Español' },
    { code: 'fr', name: 'French', native: 'Français' },
    { code: 'de', name: 'German', native: 'Deutsch' },
    { code: 'pt', name: 'Portuguese', native: 'Português' },
    { code: 'ja', name: 'Japanese', native: '日本語' },
    { code: 'ko', name: 'Korean', native: '한국어' },
    { code: 'zh', name: 'Chinese', native: '中文' },
    { code: 'ar', name: 'Arabic', native: 'العربية' },
    { code: 'ru', name: 'Russian', native: 'Русский' },
];

export default function ProfileScreen() {
    const { user, updatePreference, logout } = useUser();
    const navigate = useNavigate();
    const [showLangPicker, setShowLangPicker] = useState(false);
    const [shareToast, setShareToast] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    const handleShare = async () => {
        const shareData = {
            title: 'StreakForge',
            text: `🔥 Check out my StreakForge profile!\n\n👤 ${user.name}\n🏆 ${user.totalSessions} sessions completed\n🔥 Best streak: ${user.bestStreak} days\n\nForge your habits with StreakForge!`,
            url: window.location.origin,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                // Fallback: copy to clipboard
                await navigator.clipboard.writeText(shareData.text + '\n' + shareData.url);
                setShareToast(true);
                setTimeout(() => setShareToast(false), 2500);
            }
        } catch (err) {
            // User cancelled share or error
            if (err.name !== 'AbortError') {
                try {
                    await navigator.clipboard.writeText(shareData.text + '\n' + shareData.url);
                    setShareToast(true);
                    setTimeout(() => setShareToast(false), 2500);
                } catch { /* ignore */ }
            }
        }
    };

    const handleLanguageSelect = (lang) => {
        updatePreference('language', lang.name);
        setShowLangPicker(false);
    };

    return (
        <div className="profile-screen fade-in">
            {/* Header */}
            <div className="prof-header">
                <button className="prof-back" onClick={() => navigate(-1)} id="prof-back">
                    <ChevronLeft size={20} />
                </button>
                <h1 className="prof-title">Profile</h1>
                <button className="prof-share" onClick={handleShare} id="prof-share">
                    <Share2 size={18} />
                </button>
            </div>

            {/* Share Toast */}
            {shareToast && (
                <div className="prof-toast slide-up">
                    <Check size={14} />
                    <span>Profile copied to clipboard!</span>
                </div>
            )}

            {/* Avatar */}
            <div className="prof-avatar-section">
                <div className="prof-avatar">
                    <div className="prof-avatar-inner">
                        <User size={36} />
                    </div>
                    <div className="prof-avatar-ring" />
                </div>
                <h2 className="prof-name">{user.name}</h2>
                <p className="prof-handle">{user.handle}</p>
            </div>

            {/* Stats */}
            <div className="prof-stats">
                <div className="prof-stat">
                    <span className="prof-stat-icon">
                        <Award size={16} />
                    </span>
                    <div>
                        <p className="prof-stat-num">{user.totalSessions}</p>
                        <p className="prof-stat-label">TOTAL SESSIONS</p>
                    </div>
                </div>
                <div className="prof-stat-divider" />
                <div className="prof-stat">
                    <span className="prof-stat-icon fire">
                        <Flame size={16} />
                    </span>
                    <div>
                        <p className="prof-stat-num">{user.bestStreak}</p>
                        <p className="prof-stat-label">BEST STREAK</p>
                    </div>
                </div>
            </div>

            {/* Preferences */}
            <div className="prof-section">
                <h3 className="prof-section-title">PREFERENCES</h3>

                <div className="prof-row">
                    <div className="prof-row-left">
                        <span className="prof-row-icon"><Moon size={18} /></span>
                        <span>Dark Mode</span>
                    </div>
                    <label className="prof-toggle" id="toggle-dark-mode">
                        <input
                            type="checkbox"
                            checked={user.preferences.darkMode}
                            onChange={(e) => updatePreference('darkMode', e.target.checked)}
                        />
                        <span className="prof-toggle-slider" />
                    </label>
                </div>

                <div className="prof-row">
                    <div className="prof-row-left">
                        <span className="prof-row-icon"><Bell size={18} /></span>
                        <span>Notifications</span>
                    </div>
                    <label className="prof-toggle" id="toggle-notifications">
                        <input
                            type="checkbox"
                            checked={user.preferences.notifications}
                            onChange={(e) => updatePreference('notifications', e.target.checked)}
                        />
                        <span className="prof-toggle-slider" />
                    </label>
                </div>

                <div className="prof-row" onClick={() => setShowLangPicker(true)} id="language-row">
                    <div className="prof-row-left">
                        <span className="prof-row-icon"><Globe size={18} /></span>
                        <span>Language</span>
                    </div>
                    <div className="prof-row-right">
                        <span className="prof-row-value">{user.preferences.language}</span>
                        <ChevronRight size={16} className="prof-row-arrow" />
                    </div>
                </div>
            </div>

            {/* Account */}
            <div className="prof-section">
                <h3 className="prof-section-title">ACCOUNT</h3>

                <div className="prof-row" onClick={() => navigate('/home')} id="my-habits-btn">
                    <div className="prof-row-left">
                        <span className="prof-row-icon habits"><ListChecks size={18} /></span>
                        <span>My Habits</span>
                    </div>
                    <ChevronRight size={16} className="prof-row-arrow" />
                </div>

                <div className="prof-row" id="edit-profile">
                    <div className="prof-row-left">
                        <span className="prof-row-icon"><User size={18} /></span>
                        <span>Edit Profile</span>
                    </div>
                    <ChevronRight size={16} className="prof-row-arrow" />
                </div>

                <button className="prof-row prof-logout" onClick={handleLogout} id="logout-btn">
                    <div className="prof-row-left">
                        <span className="prof-row-icon logout"><LogOut size={18} /></span>
                        <span>Logout</span>
                    </div>
                </button>
            </div>

            {/* Language Picker Modal */}
            {showLangPicker && (
                <div className="lang-overlay" onClick={() => setShowLangPicker(false)}>
                    <div className="lang-modal slide-up" onClick={e => e.stopPropagation()}>
                        <div className="lang-modal-header">
                            <h3 className="lang-modal-title">Select Language</h3>
                            <button className="lang-modal-close" onClick={() => setShowLangPicker(false)}>
                                <X size={18} />
                            </button>
                        </div>
                        <div className="lang-list">
                            {LANGUAGES.map(lang => (
                                <button
                                    key={lang.code}
                                    className={`lang-option ${user.preferences.language === lang.name ? 'active' : ''}`}
                                    onClick={() => handleLanguageSelect(lang)}
                                >
                                    <div className="lang-option-text">
                                        <span className="lang-option-name">{lang.name}</span>
                                        <span className="lang-option-native">{lang.native}</span>
                                    </div>
                                    {user.preferences.language === lang.name && (
                                        <Check size={16} className="lang-option-check" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
