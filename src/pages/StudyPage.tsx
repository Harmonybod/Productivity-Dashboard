import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Play, Pause, RotateCcw, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { format } from 'date-fns';
import './StudyPage.css';

const TIMER_MINUTES = 25;

const StudyPage = () => {
    const navigate = useNavigate();
    const { addStudySession } = useApp();

    const [timeLeft, setTimeLeft] = useState(TIMER_MINUTES * 60);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let interval: ReturnType<typeof setInterval> | null = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(time => time - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isActive, timeLeft]);

    const toggleTimer = () => setIsActive(!isActive);
    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(TIMER_MINUTES * 60);
    };

    const handleSaveSession = () => {
        const duration = (TIMER_MINUTES * 60 - timeLeft) / 60; // in minutes
        if (duration < 1) return;

        addStudySession({
            id: Math.random().toString(36).substr(2, 9),
            date: format(new Date(), 'yyyy-MM-dd'),
            durationMinutes: parseFloat(duration.toFixed(1))
        });

        navigate('/');
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = ((TIMER_MINUTES * 60 - timeLeft) / (TIMER_MINUTES * 60)) * 100;

    return (
        <div className="study-page">

            {/* Nav */}
            <div className="nav-absolute">
                <button
                    onClick={() => navigate('/')}
                    className="home-button"
                >
                    <Home size={20} />
                    <span>Home</span>
                </button>
            </div>

            <div className="study-card">

                <h1 className="study-title">Focus Mode</h1>
                <p className="study-subtitle">Pomodoro Technique</p>

                {/* Timer Circle */}
                <div className="timer-container">
                    {/* Background Circle */}
                    <svg className="timer-svg">
                        <circle
                            cx="144"
                            cy="144"
                            r="135"
                            stroke="var(--hover-bg)"
                            strokeWidth="12"
                            fill="transparent"
                        />
                        {/* Progress Circle */}
                        <circle
                            cx="144"
                            cy="144"
                            r="135"
                            stroke="var(--accent-purple)"
                            strokeWidth="12"
                            fill="transparent"
                            strokeDasharray={2 * Math.PI * 135}
                            strokeDashoffset={2 * Math.PI * 135 * (1 - progress / 100)}
                            strokeLinecap="round"
                            style={{ transition: 'stroke-dashoffset 1s linear' }}
                        />
                    </svg>

                    <div className="timer-text">
                        {formatTime(timeLeft)}
                    </div>
                </div>

                <div className="controls">
                    <button
                        onClick={toggleTimer}
                        className="btn-toggle"
                    >
                        {isActive ? <Pause size={36} fill="currentColor" /> : <Play size={36} fill="currentColor" />}
                    </button>
                    <button
                        onClick={resetTimer}
                        className="btn-reset"
                        title="Reset"
                    >
                        <RotateCcw size={24} />
                    </button>
                </div>

                <button
                    onClick={handleSaveSession}
                    className="btn-save-session"
                >
                    <Save size={24} /> Finish & Save Session
                </button>
            </div>
        </div>
    );
};

export default StudyPage;
