import { useState, useEffect } from 'react';
import api from '../api';
import Tasks from './Tasks';

function Projects() {
    const [projects, setProjects] = useState([]);
    const [newProjectName, setNewProjectName] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedProjectId, setSelectedProjectId] = useState(null);
    const [newProjectDesc, setNewProjectDesc] = useState('');

    const fetchProjects = async () => {
        setLoading(true);
        try {
            console.log("Starting API request to /projects...");
            const response = await api.get('/projects');
            console.log("Server responded with:", response.data);
            setProjects(response.data);
            setError(null);
        } catch (err) {
            console.error("API Error details:", err);
            setError("Could not load projects. Check console.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []); 

    const handleCreateProject = async (e) => {
        e.preventDefault();
        if (!newProjectName.trim()) return;
        
        try {
            await api.post('/projects', { 
                name: newProjectName, 
                description: newProjectDesc 
            });
            setNewProjectName('');
            setNewProjectDesc(''); 
            fetchProjects();
        } catch (err) {
            console.error("Error creating project:", err);
        }
    };

    return (
        <div style={{ padding: '20px', color: '#000' }}>
            <h2>My Projects</h2>
            
            <button onClick={fetchProjects} style={{ marginBottom: '10px' }}>
                🔄 Reload Projects Manually
            </button>

            <form onSubmit={handleCreateProject} style={{ marginBottom: '20px' }}>
                <input 
                    type="text" 
                    value={newProjectName} 
                    onChange={(e) => setNewProjectName(e.target.value)} 
                    placeholder="Enter project name"
                    style={{ padding: '8px', marginRight: '10px' }}
                />
                <textarea 
                    value={newProjectDesc} 
                    onChange={(e) => setNewProjectDesc(e.target.value)} 
                    placeholder="Project description"
                    style={{ padding: '8px', marginRight: '10px', display: 'block', marginTop: '10px', width: '100%' }}
                />
                <button type="submit">Create Project</button>
            </form>

            {loading && <p>Loading data from server...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            {!loading && projects.length === 0 && <p>Database is empty or no projects for this user.</p>}

            <ul style={{ listStyle: 'none', padding: 0 }}>
                {projects.map(project => (
                    <li key={project.id} style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
                        <strong>{project.name}</strong>
                        <button 
                            onClick={() => setSelectedProjectId(project.id)} 
                            style={{ marginLeft: '15px' }}
                        >
                            View Tasks
                        </button>
                    </li>
                ))}

                {selectedProjectId && <Tasks projectId={selectedProjectId} />}
            </ul>
        </div>
    );
}

export default Projects;