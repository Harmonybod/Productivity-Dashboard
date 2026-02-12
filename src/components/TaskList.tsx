import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import './TaskList.css';

interface Task {
    id: number;
    text: string;
    completed: boolean;
}

const initialTasks = [
    { id: 1, text: "Complete 'Introduction to AI' module", completed: false },
    { id: 2, text: "Review React Hooks documentation", completed: true },
    { id: 3, text: "Submit finalized project proposal", completed: false },
    { id: 4, text: "Draft weekly progress report", completed: false },
    { id: 5, text: "Update portfolio website", completed: false },
];

const TaskList = () => {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);
    const [newTask, setNewTask] = useState("");

    const toggleTask = (id: number) => {
        setTasks(tasks.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        ));
    };

    const addTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        setTasks([{ id: Date.now(), text: newTask, completed: false }, ...tasks]);
        setNewTask("");
    };

    return (
        <div className="task-list-container">
            <div className="task-header">
                <h3>Tasks</h3>
                <span className="task-count">{tasks.filter(t => !t.completed).length} remaining</span>
            </div>

            <form onSubmit={addTask} className="add-task-form">
                <input
                    type="text"
                    placeholder="Add a new task..."
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                />
                <button type="submit"><Plus size={18} /></button>
            </form>

            <ul className="task-items">
                <AnimatePresence>
                    {tasks.map((task) => (
                        <motion.li
                            key={task.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, height: 0 }}
                            className={`task-item ${task.completed ? 'completed' : ''}`}
                        >
                            <div className="checkbox-wrapper" onClick={() => toggleTask(task.id)}>
                                <div className={`custom-checkbox ${task.completed ? 'checked' : ''}`}>
                                    {task.completed && <Check size={14} color="white" strokeWidth={3} />}
                                </div>
                            </div>
                            <span className="task-text" onClick={() => toggleTask(task.id)}>
                                {task.text}
                            </span>
                        </motion.li>
                    ))}
                </AnimatePresence>
            </ul>
        </div>
    );
};

export default TaskList;
