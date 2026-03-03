import { useState } from 'react';

export interface Subject {
	id: string;
	name: string;
	createdAt: number;
}

export interface StudySession {
	id: string;
	subjectId: string;
	date: string;
	time: string;
	duration: number; // in minutes
	content: string;
	notes: string;
	createdAt: number;
}

export interface MonthlyGoal {
	id: string;
	subjectId: string;
	month: string; // YYYY-MM
	targetHours: number; // target hours
	createdAt: number;
}

export default () => {
	const [subjects, setSubjects] = useState<Subject[]>([]);
	const [studySessions, setStudySessions] = useState<StudySession[]>([]);
	const [monthlyGoals, setMonthlyGoals] = useState<MonthlyGoal[]>([]);

	// Initialize data from localStorage
	const initData = () => {
		const savedSubjects = JSON.parse(localStorage.getItem('subjects') || '[]');
		const savedSessions = JSON.parse(localStorage.getItem('studySessions') || '[]');
		const savedGoals = JSON.parse(localStorage.getItem('monthlyGoals') || '[]');

		setSubjects(savedSubjects);
		setStudySessions(savedSessions);
		setMonthlyGoals(savedGoals);
	};

	// Subject management
	const addSubject = (name: string) => {
		const newSubject: Subject = {
			id: Date.now().toString(),
			name,
			createdAt: Date.now(),
		};
		const newSubjects = [...subjects, newSubject];
		setSubjects(newSubjects);
		localStorage.setItem('subjects', JSON.stringify(newSubjects));
		return newSubject;
	};

	const updateSubject = (id: string, name: string) => {
		const newSubjects = subjects.map((s) => (s.id === id ? { ...s, name } : s));
		setSubjects(newSubjects);
		localStorage.setItem('subjects', JSON.stringify(newSubjects));
	};

	const deleteSubject = (id: string) => {
		const newSubjects = subjects.filter((s) => s.id !== id);
		const newSessions = studySessions.filter((s) => s.subjectId !== id);
		const newGoals = monthlyGoals.filter((g) => g.subjectId !== id);

		setSubjects(newSubjects);
		setStudySessions(newSessions);
		setMonthlyGoals(newGoals);

		localStorage.setItem('subjects', JSON.stringify(newSubjects));
		localStorage.setItem('studySessions', JSON.stringify(newSessions));
		localStorage.setItem('monthlyGoals', JSON.stringify(newGoals));
	};

	// Study session management
	const addStudySession = (subjectId: string, data: Omit<StudySession, 'id' | 'createdAt'>) => {
		const newSession: StudySession = {
			...data,
			id: Date.now().toString(),
			createdAt: Date.now(),
		};
		const newSessions = [...studySessions, newSession];
		setStudySessions(newSessions);
		localStorage.setItem('studySessions', JSON.stringify(newSessions));
		return newSession;
	};

	const updateStudySession = (id: string, data: Omit<StudySession, 'id' | 'createdAt' | 'subjectId'>) => {
		const newSessions = studySessions.map((s) => (s.id === id ? { ...s, ...data } : s));
		setStudySessions(newSessions);
		localStorage.setItem('studySessions', JSON.stringify(newSessions));
	};

	const deleteStudySession = (id: string) => {
		const newSessions = studySessions.filter((s) => s.id !== id);
		setStudySessions(newSessions);
		localStorage.setItem('studySessions', JSON.stringify(newSessions));
	};

	// Monthly goal management
	const addMonthlyGoal = (subjectId: string, month: string, targetHours: number) => {
		// Remove existing goal for this subject and month
		const filtered = monthlyGoals.filter((g) => !(g.subjectId === subjectId && g.month === month));

		const newGoal: MonthlyGoal = {
			id: Date.now().toString(),
			subjectId,
			month,
			targetHours,
			createdAt: Date.now(),
		};

		const newGoals = [...filtered, newGoal];
		setMonthlyGoals(newGoals);
		localStorage.setItem('monthlyGoals', JSON.stringify(newGoals));
		return newGoal;
	};

	const deleteMonthlyGoal = (id: string) => {
		const newGoals = monthlyGoals.filter((g) => g.id !== id);
		setMonthlyGoals(newGoals);
		localStorage.setItem('monthlyGoals', JSON.stringify(newGoals));
	};

	// Calculate progress
	const getSubjectProgress = (subjectId: string, month: string) => {
		const sessionsThisMonth = studySessions.filter((s) => {
			const sessionDate = new Date(s.date);
			const sessionMonth = `${sessionDate.getFullYear()}-${String(sessionDate.getMonth() + 1).padStart(2, '0')}`;
			return s.subjectId === subjectId && sessionMonth === month;
		});

		const totalHours = sessionsThisMonth.reduce((acc, s) => acc + s.duration / 60, 0);
		const goal = monthlyGoals.find((g) => g.subjectId === subjectId && g.month === month);

		return {
			actualHours: totalHours,
			targetHours: goal?.targetHours || 0,
			sessions: sessionsThisMonth,
			isCompleted: goal ? totalHours >= goal.targetHours : false,
		};
	};

	return {
		subjects,
		studySessions,
		monthlyGoals,
		initData,
		addSubject,
		updateSubject,
		deleteSubject,
		addStudySession,
		updateStudySession,
		deleteStudySession,
		addMonthlyGoal,
		deleteMonthlyGoal,
		getSubjectProgress,
	};
};
