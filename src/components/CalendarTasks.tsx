import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CalendarTasks = () => {
    const [selected, setSelected] = useState<Date | undefined>(new Date());
    const [tasks, setTasks] = useState<{ date: string; title: string }[]>([
        { date: format(new Date(), 'yyyy-MM-dd'), title: 'Complete Dashboard' }
    ]);
    const [newTask, setNewTask] = useState('');

    const handleAddTask = () => {
        if (!selected || !newTask.trim()) return;
        setTasks([...tasks, { date: format(selected, 'yyyy-MM-dd'), title: newTask }]);
        setNewTask('');
    };

    const selectedDateStr = selected ? format(selected, 'yyyy-MM-dd') : '';
    const dayTasks = tasks.filter(t => t.date === selectedDateStr);

    return (
        <div className="bg-[var(--card-bg)] rounded-[var(--radius-lg)] p-6 shadow-sm border border-[var(--border-color)] h-full flex flex-col">
            <div className="flex items-center gap-2 mb-4 text-[var(--accent-purple)]">
                <CalendarIcon size={24} />
                <h3 className="font-semibold text-xl text-[var(--text-primary)]">Calendar</h3>
            </div>

            <div className="flex flex-col xl:flex-row gap-8 flex-1">
                <div className="calendar-wrapper bg-[var(--bg-color)] rounded-xl p-4 flex justify-center items-center shadow-inner">
                    <DayPicker
                        mode="single"
                        selected={selected}
                        onSelect={setSelected}
                        modifiersClassNames={{
                            selected: 'bg-[var(--accent-purple)] text-white hover:bg-[var(--accent-purple)]',
                            today: 'font-bold text-[var(--accent-purple)]'
                        }}
                        styles={{
                            caption: { color: 'var(--text-primary)' },
                            head_cell: { color: 'var(--text-secondary)' },
                            cell: { color: 'var(--text-primary)' },
                            nav_button: { color: 'var(--text-primary)' }
                        }}
                    />
                </div>

                <div className="flex-1 flex flex-col gap-4">
                    <h4 className="font-medium text-lg text-[var(--text-primary)] pb-2 border-b border-[var(--border-color)]">
                        Tasks for {selected ? format(selected, 'MMMM dd, yyyy') : 'Selected Date'}
                    </h4>

                    <div className="flex-1 overflow-y-auto min-h-[150px] space-y-3 pr-2 custom-scrollbar">
                        <AnimatePresence>
                            {dayTasks.length > 0 ? (
                                dayTasks.map((task, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 10 }}
                                        className="p-4 bg-[var(--hover-bg)] rounded-[var(--radius-md)] border-l-4 border-[var(--accent-purple)] text-[var(--text-primary)] shadow-sm"
                                    >
                                        {task.title}
                                    </motion.div>
                                ))
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-[var(--text-secondary)] opacity-60">
                                    <p className="italic">No tasks yet.</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', paddingTop: '0.5rem' }}>
                        <input
                            type="text"
                            value={newTask}
                            onChange={(e) => setNewTask(e.target.value)}
                            placeholder="Add a new task..."
                            style={{
                                flex: 1,
                                padding: '0.75rem 1rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'var(--bg-color)',
                                color: 'var(--text-primary)',
                                outline: 'none',
                                fontSize: '0.875rem',
                                transition: 'border-color 0.2s'
                            }}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
                            onFocus={(e) => e.target.style.borderColor = 'var(--accent-purple)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                        />
                        <button
                            onClick={handleAddTask}
                            disabled={!newTask.trim()}
                            style={{
                                padding: '0.75rem',
                                backgroundColor: 'var(--accent-purple)',
                                color: 'white',
                                borderRadius: 'var(--radius-md)',
                                border: 'none',
                                cursor: newTask.trim() ? 'pointer' : 'not-allowed',
                                opacity: newTask.trim() ? 1 : 0.5,
                                transition: 'opacity 0.2s',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                minWidth: '44px',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                            }}
                            onMouseEnter={(e) => {
                                if (newTask.trim()) e.currentTarget.style.opacity = '0.9';
                            }}
                            onMouseLeave={(e) => {
                                if (newTask.trim()) e.currentTarget.style.opacity = '1';
                            }}
                        >
                            <Plus size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CalendarTasks;
