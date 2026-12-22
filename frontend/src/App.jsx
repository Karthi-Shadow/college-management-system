
import { useEffect, useState } from 'react';

import Login from './Login';
import Register from './Register';

import {
    getRecords,
    createRecord,
    updateRecord,
    deleteRecord,
    getCurrentUser,
    logoutUser
} from './services/api';

import './App.css';

// College Management Modules
const modules = {
    students: {
        title: 'Students',
        fields: ['name', 'age', 'department']
    },

    faculty: {
        title: 'Faculty',
        fields: ['name', 'subject', 'experience']
    },

    courses: {
        title: 'Courses',
        fields: ['courseName', 'duration']
    },

    departments: {
        title: 'Departments',
        fields: ['departmentName', 'HOD']
    }
};

function App() {

    // Authentication states
    const [user, setUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);
    const [showRegister, setShowRegister] = useState(false);

    // Dashboard states
    const [activeModule, setActiveModule] = useState('students');
    const [records, setRecords] = useState([]);
    const [formData, setFormData] = useState({});
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const currentModule = modules[activeModule];

    // Check whether the user is already logged in
    useEffect(() => {

        const checkLogin = async () => {

            try {
                const result = await getCurrentUser();
                setUser(result.user);

            } catch (err) {
                setUser(null);

            } finally {
                setAuthLoading(false);
            }
        };

        checkLogin();

    }, []);

    // Load records whenever module or login changes
    useEffect(() => {

        if (user) {
            loadRecords();
        }

    }, [activeModule, user]);

    // Fetch records
    const loadRecords = async () => {

        try {
            setLoading(true);
            setError('');

            const data = await getRecords(activeModule);
            setRecords(data);

        } catch (err) {

            setError(err.message);

            if (err.status === 401) {
                setUser(null);
            }

        } finally {
            setLoading(false);
        }
    };

    // Handle input changes
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    // Create or update record
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {
            setError('');

            const data = { ...formData };

            currentModule.fields.forEach((field) => {

                if (
                    ['age', 'experience', 'duration'].includes(field)
                ) {
                    data[field] = Number(data[field]);
                }

            });

            if (editId) {

                await updateRecord(activeModule, editId, data);
                setEditId(null);

            } else {

                await createRecord(activeModule, data);

            }

            setFormData({});
            await loadRecords();

        } catch (err) {

            setError(err.message);

            if (err.status === 401) {
                setUser(null);
            }

        }
    };

    // Edit record
    const handleEdit = (record) => {

        const values = {};

        currentModule.fields.forEach((field) => {
            values[field] = record[field] ?? '';
        });

        setFormData(values);
        setEditId(record._id);

    };

    // Delete record
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this record?'
        );

        if (!confirmDelete) return;

        try {
            setError('');

            await deleteRecord(activeModule, id);
            await loadRecords();

        } catch (err) {

            setError(err.message);

            if (err.status === 401) {
                setUser(null);
            }

        }
    };

    // Switch module
    const changeModule = (module) => {

        setActiveModule(module);
        setFormData({});
        setEditId(null);
        setError('');

    };

    // Logout
    const handleLogout = async () => {

        try {
            await logoutUser();

        } catch (err) {
            setError(err.message);

        } finally {

            localStorage.removeItem('token');

            setUser(null);
            setRecords([]);
            setFormData({});
            setEditId(null);
            setShowRegister(false);

        }
    };

    // Login successful
    const handleLogin = (loggedInUser) => {

        setUser(loggedInUser);
        setShowRegister(false);

    };

    // Registration successful
    const handleRegisterSuccess = () => {

        setShowRegister(false);

    };

    // Authentication loading screen
    if (authLoading) {

        return (
            <div className="main-content">
                Checking login...
            </div>
        );

    }

    // Show Login or Register page
    if (!user) {

        if (showRegister) {

            return (
                <Register
                    onShowLogin={() => setShowRegister(false)}
                    onRegisterSuccess={handleRegisterSuccess}
                />
            );

        }

        return (
            <Login
                onLogin={handleLogin}
                onShowRegister={() => setShowRegister(true)}
            />
        );

    }

    // Dashboard
    return (

        <div className="app">

            {/* Sidebar */}
            <aside className="sidebar">

                <h2>College Admin</h2>

                <p>
                    Welcome, {user.name || user.email}
                </p>

                {/* Navigation */}
                {Object.keys(modules).map((module) => (

                    <button
                        key={module}
                        type="button"
                        className={
                            activeModule === module ? 'active' : ''
                        }
                        onClick={() => changeModule(module)}
                    >
                        {modules[module].title}
                    </button>

                ))}

                {/* Logout */}
                <button
                    type="button"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </aside>

            {/* Main Content */}
            <main className="main-content">

                <h1>
                    {currentModule.title} Management
                </h1>

                {error && (
                    <p className="error">
                        {error}
                    </p>
                )}

                {/* Add / Update Form */}
                <section className="form-section">

                    <h2>
                        {editId ? 'Update Record' : 'Add New Record'}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        {currentModule.fields.map((field) => (

                            <div
                                className="form-group"
                                key={field}
                            >

                                <label>
                                    {field}
                                </label>

                                <input
                                    type={
                                        ['age', 'experience', 'duration']
                                            .includes(field)
                                            ? 'number'
                                            : 'text'
                                    }
                                    name={field}
                                    value={formData[field] ?? ''}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                        ))}

                        <button type="submit">
                            {editId ? 'Update' : 'Add'}
                        </button>

                        {editId && (

                            <button
                                type="button"
                                onClick={() => {
                                    setEditId(null);
                                    setFormData({});
                                }}
                            >
                                Cancel
                            </button>

                        )}

                    </form>

                </section>

                {/* Records Table */}
                <section className="table-section">

                    <h2>
                        All {currentModule.title}
                    </h2>

                    {loading ? (

                        <p>Loading records...</p>

                    ) : (

                        <table>

                            <thead>

                                <tr>

                                    {currentModule.fields.map((field) => (

                                        <th key={field}>
                                            {field}
                                        </th>

                                    ))}

                                    <th>Actions</th>

                                </tr>

                            </thead>

                            <tbody>

                                {records.map((record) => (

                                    <tr key={record._id}>

                                        {currentModule.fields.map((field) => (

                                            <td key={field}>
                                                {record[field]}
                                            </td>

                                        ))}

                                        <td>

                                            <button
                                                type="button"
                                                onClick={() => handleEdit(record)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleDelete(record._id)}
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                                {records.length === 0 && (

                                    <tr>

                                        <td
                                            colSpan={
                                                currentModule.fields.length + 1
                                            }
                                        >
                                            No records found.
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    )}

                </section>

            </main>

        </div>

    );

}

export default App;
