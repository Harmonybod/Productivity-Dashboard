import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

interface ThemeToggleProps {
    isDark: boolean;
    toggle: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDark, toggle }) => {
    return (
        <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggle}
            className="p-2 rounded-full bg-transparent hover:bg-[var(--hover-bg)] transition-colors"
            title="Toggle Theme"
            style={{ color: 'var(--text-primary)' }}
        >
            {isDark ? <Sun size={24} /> : <Moon size={24} />}
        </motion.button>
    );
};

export default ThemeToggle;
