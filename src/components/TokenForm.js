import React, { useState } from 'react';
import { TextField, Button, Box, Alert } from '@mui/material';
import tokenService from '../services/tokenService';

const TokenForm = ({ onSuccess }) => {
    const [formData, setFormData] = useState({ itemName: '', price: '' });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            await tokenService.createToken(formData);
            setMessage('Token created successfully!');
            setFormData({ itemName: '', price: '' });
            onSuccess(); // Close and refresh list
        } catch (err) {
            setError('Failed to create token. Please check server connection.');
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
                label="Item Name"
                name="itemName"
                value={formData.itemName}
                onChange={handleChange}
                required
            />
            <TextField
                label="Price (INR)"
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                required
            />
            <Button type="submit" variant="contained" color="primary">
                Issue Token
            </Button>
            {message && <Alert severity="success">{message}</Alert>}
            {error && <Alert severity="error">{error}</Alert>}
        </Box>
    );
};

export default TokenForm;