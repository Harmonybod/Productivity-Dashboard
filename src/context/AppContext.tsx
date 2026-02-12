import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Task {
    id: string;
    title: string;
    date: string; // YYYY-MM-DD
    completed: boolean;
}

export interface Goal {
    id: string;
    title: string;
    color: string;
    deadline: string; // YYYY-MM-DD
    tasks: Task[];
    progress: number; // 0-100
}

export interface StudySession {
    id: string;
    date: string; // YYYY-MM-DD
    durationMinutes: number;
}

interface AppContextType {
    goals: Goal[];
    addGoal: (goal: Goal) => void;
    updateGoalProgress: (id: string, progress: number) => void;
    addTaskToGoal: (goalId: string, task: Task) => void;
    studySessions: StudySession[];
    addStudySession: (session: StudySession) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [goals, setGoals] = useState<Goal[]>(() => {
        const saved = localStorage.getItem('goals');
        return saved ? JSON.parse(saved) : [];
    });

    const [studySessions, setStudySessions] = useState<StudySession[]>(() => {
        const saved = localStorage.getItem('studySessions');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('goals', JSON.stringify(goals));
    }, [goals]);

    useEffect(() => {
        localStorage.setItem('studySessions', JSON.stringify(studySessions));
    }, [studySessions]);

    const addGoal = (goal: Goal) => {
        setGoals([...goals, goal]);
    };

    const updateGoalProgress = (id: string, progress: number) => {
        setGoals(goals.map(g => g.id === id ? { ...g, progress } : g));
    };

    const addTaskToGoal = (goalId: string, task: Task) => {
        setGoals(goals.map(g =>
            g.id === goalId ? { ...g, tasks: [...g.tasks, task] } : g
        ));
    };

    const addStudySession = (session: StudySession) => {
        setStudySessions([...studySessions, session]);
    };

    return (
        <AppContext.Provider value={{
            goals,
            addGoal,
            updateGoalProgress,
            addTaskToGoal,
            studySessions,
            addStudySession
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
};
