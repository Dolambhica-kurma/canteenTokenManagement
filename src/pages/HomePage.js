import React, { useState } from 'react';
import { 
    Container, Grid, Paper, Typography, Box, Dialog, DialogTitle, 
    DialogContent, List, ListItem, ListItemText, Divider 
} from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import ViewListIcon from '@mui/icons-material/ViewList';
import MenuBookIcon from '@mui/icons-material/MenuBook'; // New Icon for Menu
import FastfoodIcon from '@mui/icons-material/Fastfood';
import TokenForm from '../components/TokenForm';
import TokenList from '../components/TokenList';

// Mock Menu Data (You would fetch this from the backend in a real scenario)
const MOCK_MENU = [
    { item: 'Veg Thali', price: 85.00 },
    { item: 'Chicken Biryani', price: 120.00 },
    { item: 'Samosa (2 pcs)', price: 30.00 },
    { item: 'Tea/Coffee', price: 15.00 },
];

// Reusable Card Component
const FeatureCard = ({ title, description, icon, onClick, color }) => (
    <Paper 
        elevation={6} 
        sx={{ 
            p: 4, 
            textAlign: 'center', 
            cursor: 'pointer', 
            minHeight: 180, // Added min-height for consistent sizing
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            transition: '0.3s', 
            '&:hover': { transform: 'scale(1.03)', boxShadow: 10 } 
        }} 
        onClick={onClick}
    >
        {React.cloneElement(icon, { color: color || 'primary', sx: { fontSize: 40 } })}
        <Typography variant="h5" sx={{ mt: 2, fontWeight: 'bold' }}>{title}</Typography>
        <Typography variant="body2" color="text.secondary">{description}</Typography>
    </Paper>
);

const HomePage = () => {
    const [openForm, setOpenForm] = useState(false);
    const [openTokens, setOpenTokens] = useState(false);
    const [openMenu, setOpenMenu] = useState(false); // State for Menu Dialog
    const [refreshTrigger, setRefreshTrigger] = useState(0); 

    const handleFormClose = (shouldRefresh = false) => {
        setOpenForm(false);
        if (shouldRefresh) {
            setRefreshTrigger(prev => prev + 1); 
        }
    };

    return (
        <Container maxWidth="lg" sx={{ mt: 4 }}>
            {/* Header Box */}
            <Box sx={{ 
                textAlign: 'center', 
                mb: 6, 
                py: 4, 
                background: 'linear-gradient(45deg, #FE6B8B 30%, #5381ffff 90%)', 
                borderRadius: '8px',
                color: 'white'
            }}>
                <FastfoodIcon sx={{ fontSize: 60, mb: 1 }} />
                <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: '700' }}>
                    Canteen Token Management
                </Typography>
                <Typography variant="h6">
                    Streamline food token issuance and order fulfillment.
                </Typography>
            </Box>

            {/* Feature Cards Grid */}
            <Grid container spacing={4} justifyContent="center">
                
                {/* 1. Generate Token (Left) */}
                <Grid item xs={12} md={4}>
                    <FeatureCard 
                        title="Generate New Token"
                        description="Issue a new food token with item name and price."
                        icon={<AddCircleOutlineIcon />}
                        onClick={() => setOpenForm(true)}
                    />
                </Grid>

                {/* 2. Menu Card (Center) - NEW ADDITION */}
                <Grid item xs={12} md={4}>
                    <FeatureCard 
                        title="View Today's Menu"
                        description="Check out the items and prices currently available."
                        icon={<MenuBookIcon />}
                        onClick={() => setOpenMenu(true)}
                        color="secondary"
                    />
                </Grid>

                {/* 3. Manage Tokens (Right) */}
                <Grid item xs={12} md={4}>
                    <FeatureCard 
                        title="Manage Orders"
                        description="View, update status (Served/Pending), and track tokens."
                        icon={<ViewListIcon />}
                        onClick={() => setOpenTokens(true)}
                        color="info"
                    />
                </Grid>
            </Grid>

            {/* Token Form Dialog */}
            <Dialog open={openForm} onClose={() => handleFormClose()} maxWidth="sm" fullWidth>
                <DialogTitle>Generate New Food Token</DialogTitle>
                <DialogContent><TokenForm onSuccess={() => handleFormClose(true)} /></DialogContent>
            </Dialog>

            {/* Menu Card Dialog - NEW DIALOG */}
            <Dialog open={openMenu} onClose={() => setOpenMenu(false)} maxWidth="xs" fullWidth>
                <DialogTitle sx={{ textAlign: 'center', bgcolor: 'secondary.main', color: 'white' }}>
                    Today's Available Menu
                </DialogTitle>
                <DialogContent dividers>
                    <List dense>
                        {MOCK_MENU.map((menuItem, index) => (
                            <React.Fragment key={index}>
                                <ListItem>
                                    <ListItemText 
                                        primary={menuItem.item} 
                                        secondary={`Price: ₹${menuItem.price.toFixed(2)}`}
                                        primaryTypographyProps={{ variant: 'h6' }}
                                    />
                                </ListItem>
                                {index < MOCK_MENU.length - 1 && <Divider component="li" />}
                            </React.Fragment>
                        ))}
                    </List>
                    <Box sx={{ mt: 2, p: 1, bgcolor: 'grey.100', textAlign: 'center' }}>
                         <Typography variant="caption" color="text.secondary">
                             Menu is for viewing only. Tokens must be generated.
                         </Typography>
                    </Box>
                </DialogContent>
            </Dialog>

            {/* Manage Tokens Dialog */}
            <Dialog open={openTokens} onClose={() => setOpenTokens(false)} maxWidth="xl" fullWidth>
                <DialogTitle>Token Management Dashboard</DialogTitle>
                <DialogContent>
                    <TokenList refreshTrigger={refreshTrigger} />
                </DialogContent>
            </Dialog>
        </Container>
    );
};

export default HomePage;