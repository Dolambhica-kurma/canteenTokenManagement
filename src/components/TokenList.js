import React, { useState, useEffect, useMemo } from 'react';
import { 
    Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, 
    TableRow, Typography, Button, TextField, MenuItem, Select, InputLabel, 
    FormControl, Alert
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import tokenService from '../services/tokenService';

const TokenList = ({ refreshTrigger }) => {
    const [tokens, setTokens] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [error, setError] = useState('');

    const fetchTokens = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await tokenService.getAllTokens();
            setTokens(response.data);
        } catch (err) {
            setError('Failed to fetch tokens. Check if the backend server is running.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTokens();
    }, [refreshTrigger]); // Re-fetch when refreshTrigger changes

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this token?')) {
            try {
                await tokenService.deleteToken(id);
                fetchTokens(); // Refresh list
            } catch (err) {
                setError('Failed to delete token.');
            }
        }
    };

    const handleUpdateStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'Pending' ? 'Served' : 'Pending';
        try {
            await tokenService.updateTokenStatus(id, newStatus);
            fetchTokens(); // Refresh list
        } catch (err) {
            setError('Failed to update token status.');
        }
    };

    const filteredTokens = useMemo(() => {
        return tokens.filter(token => {
            const matchesSearch = token.itemName.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = filterStatus === 'All' || token.status === filterStatus;
            return matchesSearch && matchesStatus;
        });
    }, [tokens, searchTerm, filterStatus]);

    if (loading) return <Typography>Loading tokens...</Typography>;
    if (error) return <Alert severity="error">{error}</Alert>;

    return (
        <Box sx={{ mt: 3 }}>
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <TextField
                    label="Search Item Name"
                    variant="outlined"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    sx={{ flexGrow: 1 }}
                />
                <FormControl sx={{ minWidth: 150 }}>
                    <InputLabel id="status-filter-label">Status</InputLabel>
                    <Select
                        labelId="status-filter-label"
                        value={filterStatus}
                        label="Status"
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <MenuItem value="All">All</MenuItem>
                        <MenuItem value="Pending">Pending</MenuItem>
                        <MenuItem value="Served">Served</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead sx={{ bgcolor: 'grey.200' }}>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Item Name</TableCell>
                            <TableCell align="right">Price (INR)</TableCell>
                            <TableCell>Issue Date</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="center">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredTokens.length > 0 ? (
                            filteredTokens.map((token) => (
                                <TableRow key={token._id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                    <TableCell>{token._id.substring(18)}</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>{token.itemName}</TableCell>
                                    <TableCell align="right">${token.price.toFixed(2)}</TableCell>
                                    <TableCell>{new Date(token.createdAt).toLocaleString()}</TableCell>
                                    <TableCell>
                                        <Box 
                                            sx={{ 
                                                p: 0.5, 
                                                borderRadius: '4px', 
                                                textAlign: 'center', 
                                                color: 'white', 
                                                bgcolor: token.status === 'Served' ? 'success.main' : 'warning.main'
                                            }}
                                        >
                                            {token.status}
                                        </Box>
                                    </TableCell>
                                    <TableCell align="center">
                                        <Button
                                            variant="outlined"
                                            size="small"
                                            color={token.status === 'Pending' ? 'success' : 'warning'}
                                            startIcon={<CheckCircleOutlineIcon />}
                                            onClick={() => handleUpdateStatus(token._id, token.status)}
                                            sx={{ mr: 1 }}
                                        >
                                            {token.status === 'Pending' ? 'Mark Served' : 'Mark Pending'}
                                        </Button>
                                        <Button
                                            variant="outlined"
                                            size="small"
                                            color="error"
                                            startIcon={<DeleteIcon />}
                                            onClick={() => handleDelete(token._id)}
                                        >
                                            Delete
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} align="center">No tokens found.</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default TokenList;