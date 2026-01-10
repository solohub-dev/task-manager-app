import { useState, useEffect, useCallback } from 'react';
import api from '../api';

function Tasks({ projectId }) {
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [newTask, setNewTask] = useState({ title: '', description: '', assigned_user_id: '' });

    const fetchData = useCallback(async () => {
        try {
            const [tasksRes, usersRes] = await Promise.all([
                api.get(`/tasks?project_id=${projectId}&search=${search}`),
                api.get('/users')
            ]);
            setTasks(tasksRes.data);
            setUsers(usersRes.data);
        } catch (err) {
            console.error("Error fetching tasks/users", err);
        }
    }, [projectId, search]);

    useEffect(() => {
        let isMounted = true;
        const getData = async () => {
            if (isMounted) await fetchData();
        };
        getData();
        return () => { isMounted = false; };
    }, [fetchData]);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            await api.post('/tasks', { 
                ...newTask, 
                project_id: projectId 
            });
            setNewTask({ title: '', description: '', assigned_user_id: '' });
            await fetchData();
        } catch (err) {
            console.error("Task creation failed:", err);
            alert("Error creating task");
        }
    };

    return (
        <div style={{ marginTop: '20px', padding: '15px', border: '2px solid #eee' }}>
            <h3>Tasks for Project #{projectId}</h3>

            <input 
                type="text" 
                placeholder="Search tasks..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ marginBottom: '15px', padding: '5px', width: '100%' }}
            />
            <input 
                type="text" 
                placeholder="Task Description" 
                value={newTask.description || ''}
                onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                style={{ marginRight: '10px' }}
            />

            <form onSubmit={handleCreateTask} style={{ marginBottom: '20px' }}>
                <input 
                    type="text" 
                    placeholder="Task Title" 
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                    required
                    style={{ marginRight: '10px' }}
                />
                <select 
                    value={newTask.assigned_user_id || ''}
                    onChange={(e) => setNewTask({...newTask, assigned_user_id: e.target.value})}
                    required
                    style={{ marginRight: '10px' }}
                >
                    <option value="">Assign to...</option>
                    {users.map(user => (
                        <option key={user.id} value={user.id}>{user.name}</option>
                    ))}
                </select>
                <button type="submit">Add Task</button>
            </form>

            <ul style={{ listStyle: 'none', padding: 0 }}>
                {tasks.map(task => (
                    <li key={task.id} style={{ padding: '8px', borderBottom: '1px solid #eee' }}>
                        ✅ {task.title} — <i>Assigned to User ID: {task.assigned_to}</i>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Tasks;