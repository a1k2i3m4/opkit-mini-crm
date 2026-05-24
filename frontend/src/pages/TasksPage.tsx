import { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { Task, TaskStatus } from '../types/task';

import { socket } from '../socket/socket';

const statuses: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'DONE'];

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
        <div>
            <h2>Tasks</h2>

            <div style={{ marginBottom: 24 }}>
                <input
                    placeholder="New task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <button onClick={createTask}>Create</button>
            </div>

            <div style={{ display: 'flex', gap: 16 }}>
                {statuses.map((status) => (
                    <div key={status} style={{ border: '1px solid #ccc', padding: 12, width: 260 }}>
                        <h3>{status}</h3>

                        {tasks
                            .filter((task) => task.status === status)
                            .map((task) => (
                                <div key={task.id} style={{ border: '1px solid #ddd', padding: 8, marginBottom: 8 }}>
                                    <strong>{task.title}</strong>
                                    <p>{task.description}</p>

                                    <div style={{ display: 'flex', gap: 8 }}>
                                        <button onClick={() => updateStatus(task.id, 'TODO')}>TODO</button>
                                        <button onClick={() => updateStatus(task.id, 'IN_PROGRESS')}>Progress</button>
                                        <button onClick={() => updateStatus(task.id, 'DONE')}>Done</button>
                                    </div>
                                </div>
                            ))}
                    </div>
                ))}
            </div>
        </div>
    );
}