import React, {useEffect} from 'react';
import {
    Box, AppBar, Toolbar, IconButton, Badge, Typography,
    Menu, MenuItem, ListItemText, Divider, Avatar, Chip, Stack, CircularProgress
} from '@mui/material';
import {
    Notifications,  DirectionsCar, Phone, Person
} from '@mui/icons-material';
import PlacesManagementTable from './PlacesManagementTable';
import { PlacesProvider } from './PlacesContext';

import {useAuth} from "../../context/AuthContext";

interface Driver {
    username: string;
    vehicleNumber: number;
    phone: string;
    availableSeats: number;
    routeId: number;
    profilePhoto?: string;
}

const DriverHome = () => {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

    const [notifications, setNotifications] = React.useState([
        "Client 1 reserved a spot for Morning Ride",
        "Client 2 reserved a spot for Lunch Ride",
    ]);
    const { currentUser: driver,loading } = useAuth(); // Ajoutez error si disponible

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <CircularProgress /> {/* Spinner de chargement MUI */}
            </Box>
        );
    }

    // if (error) {
    //     return <div>Erreur de chargement : {error.message}</div>;
    // }
    //
    if (!driver) {
        return <div>Non connecté. Redirection...</div>;
    }

    // Déstructuration sécurisée avec valeurs par défaut
    const {
        name = "Conducteur non nommé",
        vehicleNumber = 1234,
        phone = "N/A",
        availableSeats = 0,
        profilePhoto,
    } = driver;
    console.log("driver", driver);

    // const driver: Driver = {
    //     username: 'Mohamed Amine',
    //     vehicleNumber: 1,
    //     phone: '+216 12 345 678',
    //     availableSeats: 3,
    //     routeId: 1,
    //     profilePhoto: '/path/to/profile.jpg'
    // };


    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <PlacesProvider>
            <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                minHeight: '100vh',
                backgroundColor: '#f8f9fa'
            }}>
                {/* AppBar avec design amélioré */}
                <AppBar position="sticky" sx={{
                    background: 'linear-gradient(135deg, #1976d2 0%, #0d47a1 100%)',
                    boxShadow: '0 4px 12px 0 rgba(0,0,0,0.1)'
                }}>
                    <Toolbar>
                        <Typography variant="h6" sx={{
                            flexGrow: 1,
                            fontWeight: 'bold',
                            letterSpacing: '1px',
                            display: 'flex',
                            alignItems: 'center'
                        }}>
                            <DirectionsCar sx={{ mr: 1 }} />
                            <Box component="span" sx={{ display: { xs: 'none', sm: 'block' } }}>
                                Transport Tunisie
                            </Box>
                        </Typography>

                        <Stack direction="row" spacing={2} alignItems="center">
                            <Chip
                                icon={<DirectionsCar />}
                                // label={`Véhicule: ${driver.vehicleNumber}`}
                                color="default"
                                size="small"
                                sx={{
                                    color: 'white',
                                    backgroundColor: 'rgba(255,255,255,0.2)',
                                    display: { xs: 'none', md: 'flex' }
                                }}
                            />

                            <IconButton color="inherit">
                                <Badge badgeContent={notifications.length} color="error">
                                    <Notifications />
                                </Badge>
                            </IconButton>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Typography variant="body1" color="inherit" sx={{
                                    fontWeight: 'medium',
                                    display: { xs: 'none', sm: 'block' },
                                    textTransform: 'capitalize'
                                }}>
                                    {name}
                                </Typography>
                                <IconButton edge="end" color="inherit" onClick={handleMenu}>
                                    {/*{driver.profilePhoto ? (*/}
                                    {/*    <Avatar src={driver.profilePhoto} sx={{ width: 32, height: 32 }} />*/}
                                    {/*) : (*/}
                                    {/*    <AccountCircle fontSize="medium" />*/}
                                    {/*)}*/}
                                </IconButton>
                            </Box>
                        </Stack>
                    </Toolbar>
                </AppBar>

                {/* Menu Profil amélioré */}
                <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleClose}
                    PaperProps={{
                        sx: {
                            minWidth: 280,
                            boxShadow: '0 4px 20px 0 rgba(0,0,0,0.12)',
                            borderRadius: '12px',
                            padding: '8px 0',
                            mt: 1
                        }
                    }}
                >
                    <Box sx={{ p: 2, textAlign: 'center' }}>
                        {profilePhoto ? (
                            <Avatar src={profilePhoto} sx={{
                                width: 80,
                                height: 80,
                                margin: '0 auto 10px'
                            }} />
                        ) : (
                            <Avatar sx={{
                                width: 80,
                                height: 80,
                                margin: '0 auto 10px',
                                bgcolor: 'primary.main'
                            }}>
                                <Person sx={{ fontSize: 40 }} />
                            </Avatar>
                        )}
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                            {name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Conducteur Professionnel
                        </Typography>
                    </Box>

                    <Divider sx={{ my: 1 }} />

                    <MenuItem sx={{ py: 1.5 }}>
                        <Box sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            width: '100%'
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <DirectionsCar color="primary" sx={{ mr: 2 }} />
                                <ListItemText
                                    primary="Véhicule"
                                    secondary={vehicleNumber}
                                    primaryTypographyProps={{ fontWeight: 'medium' }}
                                />
                            </Box>
                            <Chip
                                label={`${availableSeats} places`}
                                size="small"
                                color="primary"
                                variant="outlined"
                            />
                        </Box>
                    </MenuItem>

                    <MenuItem sx={{ py: 1.5 }}>
                        <Phone color="primary" sx={{ mr: 2 }} />
                        <ListItemText
                            primary="Téléphone"
                            secondary={phone}
                            primaryTypographyProps={{ fontWeight: 'medium' }}
                        />
                    </MenuItem>

                    <Divider sx={{ my: 1 }} />

                    <MenuItem onClick={handleClose} sx={{
                        py: 1.5,
                        color: 'error.main',
                        '&:hover': {
                            backgroundColor: 'error.light',
                            color: 'error.contrastText'
                        }
                    }}>
                        Déconnexion
                    </MenuItem>
                </Menu>

                {/* Contenu principal */}
                <Box sx={{
                    flexGrow: 1,
                    p: { xs: 2, md: 3 },
                    maxWidth: '1200px',
                    margin: '0 auto',
                    width: '100%'
                }}>
                    <Box sx={{
                        backgroundColor: 'background.paper',
                        borderRadius: 3,
                        boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
                        overflow: 'hidden',
                        mb: 3,
                        p: 3
                    }}>
                        <Typography variant="h5" gutterBottom sx={{
                            mb: 2,
                            fontWeight: 'bold',
                            color: 'primary.main',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1
                        }}>
                            <DirectionsCar fontSize="large" />
                            <span>Informations du Conducteur</span>
                        </Typography>

                        <Box sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
                            gap: 2,
                            mb: 2
                        }}>
                            <Box sx={{ p: 2, backgroundColor: '#f5f7fa', borderRadius: 2 }}>
                                <Typography variant="subtitle2" color="text.secondary">Nom complet</Typography>
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{name}</Typography>
                            </Box>

                            <Box sx={{ p: 2, backgroundColor: '#f5f7fa', borderRadius: 2 }}>
                                <Typography variant="subtitle2" color="text.secondary">Numéro de véhicule</Typography>
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{vehicleNumber}</Typography>
                            </Box>

                            <Box sx={{ p: 2, backgroundColor: '#f5f7fa', borderRadius: 2 }}>
                                <Typography variant="subtitle2" color="text.secondary">Places disponibles</Typography>
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{availableSeats} places</Typography>
                            </Box>
                        </Box>
                    </Box>

                    <Typography variant="h5" gutterBottom sx={{
                        mb: 3,
                        fontWeight: 'bold',
                        color: 'text.primary'
                    }}>
                        Gestion des Places
                    </Typography>

                    <Box sx={{
                        backgroundColor: 'background.paper',
                        borderRadius: 3,
                        boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
                        overflow: 'hidden'
                    }}>

                        <PlacesManagementTable
                            driverName={name}
                            vehicleId={vehicleNumber}
                            newAvailablePlace={availableSeats}


                        />
                    </Box>
                </Box>
            </Box>
        </PlacesProvider>
    );
};

export default DriverHome;