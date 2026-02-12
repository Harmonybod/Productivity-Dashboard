import { Calendar, AlertCircle } from 'lucide-react';
import './Reminders.css';

const reminders = [
    { id: 1, title: 'Database Project Due', date: 'Tomorrow, 11:59 PM', type: 'urgent' },
    { id: 2, title: 'Team Meeting', date: 'Wed, 2:00 PM', type: 'normal' },
    { id: 3, title: 'Physics Midterm', date: 'Fri, 9:00 AM', type: 'urgent' },
    { id: 4, title: 'Register for Next Sem', date: 'Oct 25', type: 'normal' },
];

const Reminders = () => {
    return (
        <div className="reminders-container">
            <div className="section-header">
                <h3><Calendar size={20} className="icon" /> Upcoming</h3>
            </div>

            <div className="reminders-list">
                {reminders.map((item) => (
                    <div key={item.id} className={`reminder-item ${item.type}`}>
                        <div className="reminder-icon">
                            {item.type === 'urgent' ?
                                <AlertCircle size={18} color="var(--accent-purple)" /> :
                                <div className="dot" />
                            }
                        </div>
                        <div className="reminder-content">
                            <span className="reminder-title">{item.title}</span>
                            <span className="reminder-date">{item.date}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Reminders;
