import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Plus, Calendar as CalendarIcon, Save, Trash2 } from 'lucide-react';
import { useApp, type Goal, type Task } from '../context/AppContext';
import './GoalsPage.css';

// Helper to generate IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

const GoalsPage = () => {
    const navigate = useNavigate();
    const { addGoal } = useApp();

    const [title, setTitle] = useState('');
    const [color, setColor] = useState('#3b82f6');
    const [deadline, setDeadline] = useState('');
    const [tasks, setTasks] = useState<Task[]>([]);

    // Task Input State
    const [taskTitle, setTaskTitle] = useState('');
    const [taskDate, setTaskDate] = useState('');

    const handleAddTask = () => {
        if (!taskTitle || !taskDate) return;
        const newTask: Task = {
            id: generateId(),
            title: taskTitle,
            date: taskDate,
            completed: false
        };
        setTasks([...tasks, newTask]);
        setTaskTitle('');
        setTaskDate('');
    };

    const handleDeleteTask = (taskId: string) => {
        setTasks(tasks.filter(t => t.id !== taskId));
    };

    const handleSaveGoal = () => {
        if (!title || !deadline) return;
        const newGoal: Goal = {
            id: generateId(),
            title,
            color,
            deadline,
            tasks,
            progress: 0
        };
        addGoal(newGoal);
        navigate('/');
    };

    return (
        <div className="goals-page">

            {/* Navigation Bar */}
            <div className="goals-header">
                <button
                    onClick={() => navigate('/')}
                    className="home-button"
                >
                    <Home size={20} />
                    <span>Home</span>
                </button>
                <h1 className="goals-title">My Goals</h1>
                <div className="header-spacer"></div>
            </div>

            {/* Main Content Card */}
            <div className="goals-card">

                <h2 className="card-title">Create New Goal</h2>

                <div className="goals-form-grid">
                    {/* Left Column: Goal Details */}
                    <div>
                        <div className="form-group">
                            <label className="form-label">Goal Name</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="form-input"
                                placeholder="e.g. Master React"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Target Deadline</label>
                            <input
                                type="date"
                                value={deadline}
                                onChange={(e) => setDeadline(e.target.value)}
                                className="form-input"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Accent Color</label>
                            <div className="color-input-wrapper">
                                <input
                                    type="color"
                                    value={color}
                                    onChange={(e) => setColor(e.target.value)}
                                    className="color-input"
                                />
                                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{color}</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Tasks */}
                    <div>
                        <label className="form-label">Key Milestones / Tasks</label>

                        <div className="task-input-group">
                            <input
                                type="text"
                                value={taskTitle}
                                onChange={(e) => setTaskTitle(e.target.value)}
                                placeholder="Task title"
                                className="form-input"
                                style={{ flex: 1, padding: '0.75rem' }}
                            />
                            <input
                                type="date"
                                value={taskDate}
                                onChange={(e) => setTaskDate(e.target.value)}
                                className="form-input"
                                style={{ width: '140px', padding: '0.75rem' }}
                            />
                            <button
                                onClick={handleAddTask}
                                className="btn-add-task"
                            >
                                <Plus size={16} /> Add
                            </button>
                        </div>

                        <div className="task-list custom-scrollbar">
                            {tasks.length === 0 && (
                                <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontStyle: 'italic', padding: '2rem 0' }}>No tasks added yet.</p>
                            )}
                            {tasks.map((task) => (
                                <div key={task.id} className="task-item">
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{task.title}</span>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <CalendarIcon size={10} /> {task.date}
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => handleDeleteTask(task.id)}
                                        className="delete-btn"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="form-footer">
                    <button
                        onClick={handleSaveGoal}
                        disabled={!title || !deadline}
                        className="btn-create"
                    >
                        <Save size={20} /> Create Goal
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GoalsPage;
