
const BASE_URL = 'https://college-management-system-a9rj.onrender.com/api';

// Common API request
const apiRequest = async (url, options = {}) => {
    const response = await fetch(`${BASE_URL}/${url}`, {
        ...options,
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        }
    });

    // Handle responses that don't contain JSON
    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
        const error = new Error(
            result.message || 'API request failed'
        );

        error.status = response.status;
        throw error;
    }

    return result;
};

// Login
export const loginUser = (data) => {
    return apiRequest('auth/login', {
        method: 'POST',
        body: JSON.stringify(data)
    });
};


// Register
export const registerUser = async (data) => {

    const response = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        credentials: 'include',
        body: data
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(result.message || 'Registration failed');
    }

    return result;
};
// Check currently logged-in user
export const getCurrentUser = () => {
    return apiRequest('auth/me');
};

// Logout
export const logoutUser = () => {
    return apiRequest('auth/logout', {
        method: 'POST'
    });
};

// Get records
export const getRecords = (resource) => {
    return apiRequest(resource);
};

// Create record
export const createRecord = (resource, data) => {
    return apiRequest(resource, {
        method: 'POST',
        body: JSON.stringify(data)
    });
};

// Update record
export const updateRecord = (resource, id, data) => {
    return apiRequest(`${resource}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
    });
};

// Delete record
export const deleteRecord = (resource, id) => {
    return apiRequest(`${resource}/${id}`, {
        method: 'DELETE'
    });
};
