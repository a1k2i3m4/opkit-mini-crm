import { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { Task, TaskStatus } from '../types/task';

import { socket } from '../socket/socket';

const statuses: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'DONE'];
const statusLabels: Record<TaskStatus, string> = {
    TODO: 'To do',
    IN_PROGRESS: 'In progress',
    DONE: 'Done',
};

export default function TasksPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [title, setTitle] = useState('');

    useEffect(() => {
        socket.on('task-status-changed', () => {
            fetchTasks();
        });

        return () => {
            socket.off('task-status-changed');
        };
    }, []);
    const fetchTasks = async () => {
        const response = await api.get<Task[]>('/tasks');
        setTasks(response.data);
    };

    const createTask = async () => {
        if (!title.trim()) return;

        await api.post('/tasks', {
            title,
            description: '',
        });

        setTitle('');
        fetchTasks();
    };

    const updateStatus = async (id: string, status: TaskStatus) => {
        await api.patch(`/tasks/${id}`, { status });
        fetchTasks();
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    return (
        <div className="tasks-page">
            <div className="tasks-toolbar">
                <div>
                    <span className="section-chip green">task board</span>
                    <h2>Tasks</h2>
                    <p className="section-copy">Простая доска: задачи разбиты по статусам.</p>
                </div>

                <div className="stats-row">
                    {statuses.map((status) => (
                        <div key={status} className="stat-card">
                            <strong>{statusLabels[status]}</strong>
                            <span>{tasks.filter((task) => task.status === status).length}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="create-box">
                <input
                    placeholder="New task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <button className="primary-button" onClick={createTask}>
                    Create task
                </button>
            </div>

            <div className="board-grid">
                {statuses.map((status) => (
                    <div key={status} className={`board-column ${status.toLowerCase()}`}>
                        <div className="column-header">
                            <h3>{statusLabels[status]}</h3>
                            <span>{tasks.filter((task) => task.status === status).length} items</span>
                        </div>

                        {tasks
                            .filter((task) => task.status === status)
                            .map((task) => (
                                <div key={task.id} className="task-card">
                                    <strong>{task.title}</strong>
                                    <p>{task.description || 'No description yet, just title for now.'}</p>

                                    <div className="task-actions">
                                        <button onClick={() => updateStatus(task.id, 'TODO')}>TODO</button>
                                        <button onClick={() => updateStatus(task.id, 'IN_PROGRESS')}>Progress</button>
                                        <button onClick={() => updateStatus(task.id, 'DONE')}>Done</button>
                                    </div>
                                </div>
                            ))}

                        {tasks.every((task) => task.status !== status) && (
                            <div className="empty-column">No tasks here yet</div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
