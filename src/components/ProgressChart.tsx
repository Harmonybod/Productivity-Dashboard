import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { TrendingUp } from 'lucide-react';

const data = [
    { name: 'Mon', completion: 40 },
    { name: 'Tue', completion: 60 },
    { name: 'Wed', completion: 45 },
    { name: 'Thu', completion: 80 },
    { name: 'Fri', completion: 70 },
    { name: 'Sat', completion: 90 },
    { name: 'Sun', completion: 65 },
];

const ProgressChart = () => {
    return (
        <div className="bg-[var(--card-bg)] rounded-[var(--radius-lg)] p-6 shadow-sm border border-[var(--border-color)] h-full flex flex-col">
            <div className="flex items-center gap-2 mb-4 text-[var(--accent-green)]">
                <TrendingUp size={20} />
                <h3 className="font-semibold text-lg text-[var(--text-primary)]">Productivity Flow</h3>
            </div>

            <div className="flex-1 min-h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--accent-green)" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="var(--accent-green)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                            dy={10}
                        />
                        <YAxis hide domain={[0, 100]} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'var(--card-bg)',
                                borderColor: 'var(--border-color)',
                                borderRadius: '8px',
                                color: 'var(--text-primary)'
                            }}
                            itemStyle={{ color: 'var(--accent-green)' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="completion"
                            stroke="var(--accent-green)"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorPv)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default ProgressChart;
