import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import TaskList from './TaskList.tsx';
import GoalProgress from './GoalProgress.tsx';
import StudyTracker from './StudyTracker.tsx';
import CalendarTasks from './CalendarTasks.tsx';
import QuoteWidget from './QuoteWidget.tsx';
import ThemeToggle from './ThemeToggle.tsx';
import StreakCounter from './StreakCounter.tsx';
import ProgressChart from './ProgressChart.tsx';
import './Dashboard.css';

interface DashboardProps {
    isDark: boolean;
    toggleTheme: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ isDark, toggleTheme }) => {
    const [streak, setStreak] = useState(0);

    useEffect(() => {
        const storedStreak = localStorage.getItem('streak');
        const lastVisit = localStorage.getItem('lastVisit');
        const today = new Date().toDateString();

        if (lastVisit === today) {
            setStreak(Number(storedStreak) || 0);
        } else {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);

            if (lastVisit === yesterday.toDateString()) {
                const newStreak = (Number(storedStreak) || 0) + 1;
                setStreak(newStreak);
                localStorage.setItem('streak', String(newStreak));
            } else {
                setStreak(1);
                localStorage.setItem('streak', '1');
            }
            localStorage.setItem('lastVisit', today);
        }
    }, []);

    return (
        <div className={`dashboard-container ${isDark ? 'dark' : ''}`}>
            <header className="dashboard-header flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-4xl font-bold mb-2">Hello, Cello</h1>
                    <p className="text-[var(--text-secondary)] text-lg capitalize font-medium opacity-80">
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <StreakCounter streak={streak} />
                    <ThemeToggle isDark={isDark} toggle={toggleTheme} />
                </div>
            </header>

            <div className="dashboard-grid gap-6">
                <motion.div
                    className="widget task-widget"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <TaskList />
                </motion.div>

                <motion.div
                    className="widget goals-widget"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <GoalProgress />
                </motion.div>

                <motion.div
                    className="widget study-widget"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <StudyTracker />
                </motion.div>

                <motion.div
                    className="widget calendar-widget"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <CalendarTasks />
                </motion.div>

                <motion.div
                    className="widget chart-widget"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.35 }}
                >
                    <ProgressChart />
                </motion.div>

                <motion.div
                    className="widget quote-widget"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <QuoteWidget />
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
