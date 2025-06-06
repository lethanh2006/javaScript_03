import React, { useState } from 'react';
import axios from 'axios';

const UserForm = () => {
    const [user, setUser] = useState({
        fullName: '',
        email: '',
        password: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        axios.post('http://localhost:8000/users/', user)
            .then(() => {
                alert("User created successfully");
            })
    };

    return (
        <div>
            <h1>Create New User</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder="Full Name" 
                    value={user.fullName}
                    onChange={(e) => setUser({ ...user, fullName: e.target.value })}
                />
                <input 
                    type="email" 
                    placeholder="Email" 
                    value={user.email}
                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    value={user.password}
                    onChange={(e) => setUser({ ...user, password: e.target.value })}
                />
                <button type="submit">Create User</button>
            </form>
        </div>
    );
};

export default UserForm;
