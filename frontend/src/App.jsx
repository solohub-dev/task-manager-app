import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Projects from './components/Projects';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

    const handleLoginSuccess = () => {
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
    };

    return (
        <Router>
            <div className="App">
                <nav style={{ padding: '10px', background: '#eee', display: 'flex', justifyContent: 'space-between' }}>
                    <strong>Task Manager</strong>
                    {isAuthenticated && <button onClick={handleLogout}>Logout</button>}
                </nav>

                <Routes>
                    <Route 
                        path="/login" 
                        element={!isAuthenticated ? <Login onLoginSuccess={handleLoginSuccess} /> : <Navigate to="/dashboard" />} 
                    />
                    <Route 
                        path="/dashboard" 
                        element={isAuthenticated ? <Projects /> : <Navigate to="/login" />} 
                    />
                    <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;