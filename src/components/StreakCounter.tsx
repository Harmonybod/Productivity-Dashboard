import { Flame } from 'lucide-react';
import { motion } from 'framer-motion';

interface StreakProps {
    streak: number;
}

const StreakCounter: React.FC<StreakProps> = ({ streak }) => {
    return (
        <motion.div
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                backgroundColor: 'var(--hover-bg)',
                borderRadius: '9999px',
                border: '1px solid var(--border-color)'
            }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
        >
            <Flame style={{ color: '#f97316' }} size={20} fill={streak > 0 ? "#f97316" : "none"} />
            <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                {streak} Day Streak
            </span>
        </motion.div>
    );
};

export default StreakCounter;
