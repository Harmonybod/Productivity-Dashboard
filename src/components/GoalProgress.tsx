import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

const GoalProgress = () => {
    const navigate = useNavigate();
    const { goals } = useApp();

    return (
        <div
            className="bg-[var(--card-bg)] rounded-[var(--radius-lg)] p-6 shadow-sm border border-[var(--border-color)] h-full flex flex-col"
            style={{ cursor: 'pointer' }}
            onClick={() => navigate('/goals')}
        >
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-lg text-[var(--text-primary)]">My Goals</h3>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate('/goals');
                    }}
                    className="p-2 bg-[var(--hover-bg)] rounded-full hover:bg-[var(--border-color)] transition-colors text-[var(--text-primary)]"
                    title="Add New Goal"
                    style={{ cursor: 'pointer' }}
                >
                    <Plus size={20} />
                </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto max-h-[300px] pr-2">
                {goals.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-[var(--text-secondary)] py-8">
                        <p className="mb-4 text-center">No goals set yet.</p>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                navigate('/goals');
                            }}
                            className="bg-[var(--text-primary)] text-[var(--bg-color)] px-4 py-2 rounded-[var(--radius-md)] text-sm font-medium"
                            style={{ cursor: 'pointer' }}
                        >
                            Create One
                        </button>
                    </div>
                ) : (
                    goals.map((goal) => (
                        <div key={goal.id} className="goal-item" onClick={(e) => e.stopPropagation()}>
                            <div className="flex justify-between mb-2 text-sm font-medium" style={{ alignItems: 'center' }}>
                                <span style={{ color: goal.color }}>{goal.title}</span>
                                <span className="text-[var(--text-secondary)]">{goal.progress}%</span>
                            </div>
                            <div className="h-2 w-full bg-[var(--hover-bg)] rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: goal.color }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${goal.progress}%` }}
                                    transition={{ duration: 1, ease: "easeOut" }}
                                />
                            </div>
                            <div className="text-xs text-[var(--text-secondary)] mt-1" style={{ textAlign: 'center' }}>
                                Target: {goal.deadline}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default GoalProgress;
