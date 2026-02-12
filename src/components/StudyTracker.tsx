import { useNavigate } from 'react-router-dom';
import { Timer } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { format, parseISO } from 'date-fns';

const StudyTracker = () => {
    const navigate = useNavigate();
    const { studySessions } = useApp();

    // Aggregate sessions by date
    const aggregatedData = studySessions.reduce((acc, session) => {
        const date = session.date;
        acc[date] = (acc[date] || 0) + session.durationMinutes;
        return acc;
    }, {} as Record<string, number>);

    // Convert to array and take last 7 days or so
    const chartData = Object.entries(aggregatedData)
        .map(([date, minutes]) => ({
            date: format(parseISO(date), 'MMM dd'),
            hours: parseFloat((minutes / 60).toFixed(1))
        }))
        .slice(-7); // Last 7 entries

    return (
        <div
            className="bg-[var(--card-bg)] rounded-[var(--radius-lg)] p-6 shadow-sm border border-[var(--border-color)] h-full flex flex-col cursor-pointer group"
            onClick={() => navigate('/study')}
        >
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-[var(--accent-purple)]">
                    <Timer size={20} />
                    <h3 className="font-semibold text-lg text-[var(--text-primary)]">Study Hours</h3>
                </div>
                <span className="text-xs text-[var(--text-secondary)] group-hover:text-[var(--accent-purple)] transition-colors">Click to Track</span>
            </div>

            <div className="flex-1 min-h-[200px]">
                {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <XAxis
                                dataKey="date"
                                tickLine={false}
                                axisLine={false}
                                tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                            />
                            <YAxis hide />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'var(--card-bg)',
                                    borderColor: 'var(--border-color)',
                                    borderRadius: '8px',
                                    color: 'var(--text-primary)'
                                }}
                                cursor={{ fill: 'var(--hover-bg)' }}
                            />
                            <Bar
                                dataKey="hours"
                                fill="var(--accent-purple)"
                                radius={[4, 4, 0, 0]}
                                barSize={40}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-full flex items-center justify-center text-[var(--text-secondary)] text-sm">
                        No study sessions recorded yet.
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudyTracker;
