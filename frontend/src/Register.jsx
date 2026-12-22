
import { useState } from 'react';
import { registerUser } from './services/api';
import './Login.css';

function Register({ onShowLogin, onRegisterSuccess }) {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [profileImage, setProfileImage] = useState(null);
    const [preview, setPreview] = useState('');

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    // Handle profile picture selection
    const handleImageChange = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setError('');

        // Allowed image types
        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (!allowedTypes.includes(file.type)) {
            setError('Only JPG, PNG and WEBP images are allowed');
            e.target.value = '';
            return;
        }

        // Maximum size: 2 MB
        if (file.size > 2 * 1024 * 1024) {
            setError('Image size must be less than 2 MB');
            e.target.value = '';
            return;
        }

        setProfileImage(file);

        // Show image preview
        setPreview(URL.createObjectURL(file));
    };

    // Handle registration
    const handleSubmit = async (e) => {

        e.preventDefault();

        setError('');
        setSuccess('');

        if (password.length < 8) {
            setError('Password must contain at least 8 characters');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);

        try {

            // Create FormData
            const formData = new FormData();

            formData.append('name', name);
            formData.append('email', email);
            formData.append('password', password);

            if (profileImage) {
                formData.append('profileImage', profileImage);
            }

            // Send data to backend
            const result = await registerUser(formData);

            setSuccess(
                result.message || 'Registration successful!'
            );

            // Return to login
            setTimeout(() => {
                onRegisterSuccess();
            }, 1500);

        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="login-page">

            <div className="login-card">

                <h1>Create Account</h1>

                <p>
                    Register for your College Management System
                </p>

                <form onSubmit={handleSubmit}>

                    {/* Profile Picture */}
                    <label>Profile Picture</label>

                    <div style={{ marginBottom: '15px' }}>

                        {preview && (
                            <img
                                src={preview}
                                alt="Profile Preview"
                                style={{
                                    width: '100px',
                                    height: '100px',
                                    borderRadius: '50%',
                                    objectFit: 'cover',
                                    display: 'block',
                                    marginBottom: '10px'
                                }}
                            />
                        )}

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleImageChange}
                        />

                        <small>
                            JPG, PNG or WEBP (Maximum 2 MB)
                        </small>

                    </div>

                    <label>Full Name</label>

                    <input
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Minimum 8 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={8}
                    />

                    <label>Confirm Password</label>

                    <input
                        type="password"
                        placeholder="Re-enter your password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />

                    {error && (
                        <p className="login-error">
                            {error}
                        </p>
                    )}

                    {success && (
                        <p style={{ color: 'green' }}>
                            {success}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Creating Account...' : 'Register'}
                    </button>

                </form>

                <p>
                    Already have an account?{' '}

                    <span
                        onClick={onShowLogin}
                        style={{
                            color: 'blue',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}
                    >
                        Login
                    </span>
                </p>

            </div>

        </div>

    );
}

export default Register;
