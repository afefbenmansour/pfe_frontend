import { useState, useEffect } from "react";
import LogoutIcon from '@mui/icons-material/Logout';
import {
    Container,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    CircularProgress,
    Button,
    Box,
    AppBar,
    Toolbar,
    IconButton,
    Menu,
    MenuItem,
    Avatar,
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    useTheme,
    ThemeProvider,
    createTheme,
    TextField,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Drawer,
    Divider
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import RouteIcon from '@mui/icons-material/Route';
import EventSeatIcon from '@mui/icons-material/EventSeat';
import HistoryIcon from '@mui/icons-material/History';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import { useNavigate } from "react-router-dom";
import {fetchPlacesAvailable, notification, useDrivers} from "../../api";
import AvailabilityDialog from "./availabilityDialog";
import DeleteReservationDialog from "./deleteReservation";
import Profile from "../Client/auth/profile";
import Consulte from "./Consulter";
import {useAuth} from "../../context/AuthContext";

interface Driver {
    username: string;
    phone: string;
    routeId: number;
    vehicle: {
        id: number;
        numbrPlaces: number;
    };
    totalPlaces?: number;
    reservedPlaces?: number;
    availablePlaces?: number;
}

interface Route {
    id: number;
    name: string;
    availableSeats: number;
}

const theme = createTheme({
    palette: {
        primary: {
            main: '#1976d2',
        },
        secondary: {
            main: '#dc004e',
        },
        background: {
            default: '#f5f5f5',
        },
    },
    typography: {
        h4: {
            fontWeight: 600,
            color: '#2c3e50',
        },
        body1: {
            color: '#34495e',
        },
    },
});

export default function Availability() {
    const { data: drivers, isLoading, error, refetch } = useDrivers();
    const [updatedDrivers, setUpdatedDrivers] = useState<Driver[]>([]);
    const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
    const [reservationConfirmedDriver, setReservationConfirmedDriver] = useState<Driver | null>(null);
    const [openCancelDialog, setOpenCancelDialog] = useState(false);
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedRouteId, setSelectedRouteId] = useState<number | null>(null);
    const [drawerOpen, setDrawerOpen] = useState(true);
    const [activeView, setActiveView] = useState('reservation'); // 'reservation' ou 'history'

    const navigate = useNavigate();
    const muiTheme = useTheme();
    const { currentUser: client } = useAuth();
    useEffect(() => {
        const fetchData = async () => {
            try {
                // Si vous utilisez déjà useDrivers, gardez cette partie
                if (drivers) {

                    const placesData = await fetchPlacesAvailable();

                    // Fusionnez les données
                    const mergedDrivers = drivers.map(driver => {
                        const placeInfo = placesData.find((item: any) =>
                            item.vehicleId === driver.vehicle?.id);

                        return {
                            ...driver,
                            totalPlaces: placeInfo?.totalPlaces || driver.vehicle?.numbrPlaces,
                            reservedPlaces: placeInfo?.reservedPlaces || 0,
                            availablePlaces: placeInfo?.availablePlaces || driver.vehicle?.numbrPlaces
                        };
                    });

                    setUpdatedDrivers(mergedDrivers);
                }
            } catch (error) {
                console.error("Erreur lors du chargement des données:", error);
            }
        };

        fetchData();
    }, [drivers]);

    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const toggleDrawer = (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
        if (
            event.type === 'keydown' &&
            ((event as React.KeyboardEvent).key === 'Tab' ||
                (event as React.KeyboardEvent).key === 'Shift')
        ) {
            return;
        }
        setDrawerOpen(open);
    };

    const handleOpenConfirmDialog = (driver: Driver) => {
        setSelectedDriver(driver);
        setOpenConfirmDialog(true);
    };

    const sendNotificationToDriver = async (driver: Driver) => {
        try {
            await notification(driver.routeId, "Votre réservation a été confirmée.");
        } catch (err) {
            console.error("Erreur lors de l'envoi de la notification", err);
        }
    };
    const handleConfirmReservation = async () => {
        if (selectedDriver) {
            try {
                // Envoyez la requête de réservation
                const response = await fetch('http://votre-api-endpoint/reserver', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        vehicleId: selectedDriver.vehicle.id,
                        clientId: client?.id // Si vous avez l'info du client
                    })
                });

                if (!response.ok) {
                    throw new Error('Échec de la réservation');
                }

                // Mettez à jour localement
                const updatedDriversList = updatedDrivers.map(driver =>
                    driver.username === selectedDriver.username
                        ? {
                            ...driver,
                            availablePlaces: (driver.availablePlaces || 0) - 1,
                            reservedPlaces: (driver.reservedPlaces || 0) + 1
                        }
                        : driver
                );

                setUpdatedDrivers(updatedDriversList);
                await sendNotificationToDriver(selectedDriver);
                setReservationConfirmedDriver(selectedDriver);
                setSelectedDriver(null);

            } catch (error) {
                console.error("Erreur lors de la réservation:", error);
                // Affichez une notification d'erreur
            }
        }
    };
    // const handleConfirmReservation = async () => {
    //     if (selectedDriver) {
    //         const updatedDriver = {
    //             ...selectedDriver,
    //             vehicle: {
    //                 ...selectedDriver.vehicle,
    //                 numbrPlaces: selectedDriver.vehicle.numbrPlaces - 1
    //             }
    //         };
    //
    //         const updatedDriversList = updatedDrivers.map((driver) =>
    //             driver.username === selectedDriver.username ? updatedDriver : driver
    //         );
    //         setUpdatedDrivers(updatedDriversList);
    //
    //         await sendNotificationToDriver(selectedDriver);
    //
    //         setReservationConfirmedDriver(updatedDriver);
    //         setSelectedDriver(null);
    //         refetch();
    //     }
    // };

    const handleCancelReservation = () => {
        if (reservationConfirmedDriver) {
            const updatedDriver = {
                ...reservationConfirmedDriver,
                vehicle: {
                    ...reservationConfirmedDriver.vehicle,
                    numbrPlaces: reservationConfirmedDriver.vehicle.numbrPlaces + 1
                }
            };

            const updatedDriversList = updatedDrivers.map((driver) =>
                driver.username === reservationConfirmedDriver.username ? updatedDriver : driver
            );
            setUpdatedDrivers(updatedDriversList);

            setReservationConfirmedDriver(null);
            setSelectedDriver(null);
        }
    };

    const handleConfirmCancelReservation = () => {
        if (selectedDriver) {
            const updatedDriver = {
                ...selectedDriver,
                vehicle: {
                    ...selectedDriver.vehicle,
                    numbrPlaces: selectedDriver.vehicle.numbrPlaces + 1
                }
            };

            const updatedDriversList = updatedDrivers.map((driver) =>
                driver.username === selectedDriver.username ? updatedDriver : driver
            );
            setUpdatedDrivers(updatedDriversList);
        }

        setReservationConfirmedDriver(null);
        setSelectedDriver(null);
        setOpenCancelDialog(false);
    };

    const handleLogout = () => {
        navigate('/client/auth/SignIn');
    };

    const handleProfile = () => {
        navigate('/profile');
    }

    const drawerContent = (
        <Box
            sx={{ width: 250 }}
            role="presentation"
            onClick={toggleDrawer(false)}
            onKeyDown={toggleDrawer(false)}
        >
            <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography variant="h6" color="primary">
                    Menu
                </Typography>
            </Box>
            <Divider />
            <List>
                <ListItem disablePadding>
                    <ListItemButton
                        selected={activeView === 'profil'}
                        onClick={() => setActiveView('profil')}
                    >
                        <ListItemIcon>
                            <PersonIcon color={activeView === 'profil' ? 'primary' : 'inherit'} />
                        </ListItemIcon>
                        <ListItemText primary="Profil" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton
                        selected={activeView === 'reservation'}
                        onClick={() => setActiveView('reservation')}
                    >
                        <ListItemIcon>
                            <BookmarkIcon color={activeView === 'reservation' ? 'primary' : 'inherit'} />
                        </ListItemIcon>
                        <ListItemText primary="Réservation" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton
                        selected={activeView === 'history'}
                        onClick={() => setActiveView('history')}
                    >
                        <ListItemIcon>
                            <HistoryIcon color={activeView === 'history' ? 'primary' : 'inherit'} />
                        </ListItemIcon>
                        <ListItemText primary="Historique" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton
                        selected={activeView === 'logout'}
                        onClick={handleLogout}
                    >
                        <ListItemIcon>

                            <LogoutIcon color={activeView === 'logout' ? 'primary' : 'inherit'} />
                        </ListItemIcon>
                        <ListItemText primary="Déconnexion" />
                    </ListItemButton>
                </ListItem>

            </List>
        </Box>
    );

    return (
        <ThemeProvider theme={theme}>
            <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: theme.palette.background.default }}>
                {/* Drawer (Menu latéral) */}
                <Drawer
                    anchor="left"
                    open={drawerOpen}
                    onClose={toggleDrawer(false)}
                    variant="persistent"
                >
                    {drawerContent}
                </Drawer>

                {/* Contenu principal */}
                <Box sx={{ flexGrow: 1 }}>
                    <AppBar position="static" elevation={1} sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
                        <Toolbar>
                            <IconButton
                                size="large"
                                edge="start"
                                color="inherit"
                                aria-label="menu"
                                sx={{ mr: 2 }}
                                onClick={toggleDrawer(!drawerOpen)}
                            >
                                <MenuIcon />
                            </IconButton>
                            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                                Transport application
                            </Typography>

                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Avatar sx={{ bgcolor: 'secondary.main', mr: 1 }}>
                                    <PersonIcon />
                                </Avatar>
                                <Typography variant="subtitle1" sx={{ mr: 2 }}>
                                    {client && client.name}
                                </Typography>


                            </Box>
                        </Toolbar>
                    </AppBar>

                    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                        {activeView === 'reservation' ? (
                            <>
                                <Box sx={{ backgroundColor: 'white', p: 3, borderRadius: 2, boxShadow: 1, mb: 3 }}>
                                    <Typography variant="h4" align="center" gutterBottom sx={{ color: theme.palette.primary.main }}>
                                        Disponibilité des Conducteurs
                                    </Typography>
                                    <Typography variant="body1" align="center" color="textSecondary" paragraph>
                                        Consultez les conducteurs disponibles et réservez votre place pour votre trajet.
                                    </Typography>
                                </Box>

                                {isLoading ? (
                                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                                        <CircularProgress size={60} />
                                    </Box>
                                ) : error ? (
                                    <Box sx={{ backgroundColor: 'error.light', p: 2, borderRadius: 1, textAlign: 'center' }}>
                                        <Typography variant="body1" color="error.dark">
                                            Erreur de chargement des conducteurs. Veuillez réessayer.
                                        </Typography>
                                        <Button variant="contained" color="primary" onClick={() => refetch()} sx={{ mt: 2 }}>
                                            Réessayer
                                        </Button>
                                    </Box>
                                ) : updatedDrivers.length === 0 ? (
                                    <Box sx={{ backgroundColor: 'grey.100', p: 3, borderRadius: 1, textAlign: 'center' }}>
                                        <Typography variant="body1" color="textSecondary">
                                            Aucun conducteur disponible pour le moment.
                                        </Typography>
                                    </Box>
                                ) : (
                                    <Paper elevation={3} sx={{ borderRadius: 2 }}>
                                        <TableContainer>
                                            <Table>
                                                <TableHead>
                                                    <TableRow sx={{ backgroundColor: theme.palette.primary.main }}>
                                                        <TableCell align="left" sx={{ color: 'white' }}>
                                                            <PersonIcon sx={{ mr: 1 }} /> Conducteur
                                                        </TableCell>
                                                        <TableCell align="center" sx={{ color: 'white' }}>
                                                            <DirectionsCarIcon sx={{ mr: 1 }} /> Véhicule
                                                        </TableCell>
                                                        <TableCell align="center" sx={{ color: 'white' }}>
                                                            <PhoneIcon sx={{ mr: 1 }} /> Contact
                                                        </TableCell>
                                                        <TableCell align="center" sx={{ color: 'white' }}>
                                                            <EventSeatIcon sx={{ mr: 1 }} /> Places
                                                        </TableCell>
                                                        <TableCell align="center" sx={{ color: 'white' }}>Actions</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {updatedDrivers.map((driver) => (
                                                        <TableRow key={driver.username} hover>
                                                            <TableCell align="left">
                                                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                                    <Avatar sx={{ bgcolor: 'secondary.main', mr: 2 }}>
                                                                        {driver.username.charAt(0).toUpperCase()}
                                                                    </Avatar>
                                                                    <Typography>{driver.username}</Typography>
                                                                </Box>
                                                            </TableCell>
                                                            <TableCell align="center">
                                                                <Chip
                                                                    label={driver.vehicle ? `#${driver.vehicle.id}` : "N/A"}
                                                                    color="primary"
                                                                    variant="outlined"
                                                                />
                                                            </TableCell>
                                                            <TableCell align="center">
                                                                <Button variant="text" startIcon={<PhoneIcon />} href={`tel:${driver.phone}`}>
                                                                    {driver.phone}
                                                                </Button>
                                                            </TableCell>
                                                            {/*<TableCell align="center">*/}
                                                            {/*    <Chip*/}
                                                            {/*        label={driver.vehicle?.numbrPlaces ?? 'N/A'}*/}
                                                            {/*        color={driver.vehicle?.numbrPlaces! > 0 ? 'success' : 'error'}*/}
                                                            {/*        variant="outlined"*/}
                                                            {/*    />*/}
                                                            {/*</TableCell>*/}
                                                            <TableCell align="center">
                                                                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                                    <Chip
                                                                        label={`${driver.availablePlaces || 0} / ${driver.totalPlaces || 0}`}
                                                                        color={driver.availablePlaces! > 0 ? 'success' : 'error'}
                                                                        variant="outlined"
                                                                        sx={{ mb: 1 }}
                                                                    />
                                                                    <Typography variant="caption" color="text.secondary">
                                                                        {driver.reservedPlaces || 0} réservées
                                                                    </Typography>
                                                                </Box>
                                                            </TableCell>
                                                            <TableCell align="center">
                                                                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                                                    {reservationConfirmedDriver?.username === driver.username ? (
                                                                        <Button variant="contained" color="error" onClick={handleCancelReservation}>
                                                                            Annuler
                                                                        </Button>
                                                                    ) : (
                                                                        <Button
                                                                            variant="contained"
                                                                            color="primary"
                                                                            disabled={!driver.vehicle || driver.vehicle.numbrPlaces <= 0}
                                                                            onClick={() => handleOpenConfirmDialog(driver)}
                                                                        >
                                                                            Réserver
                                                                        </Button>
                                                                    )}
                                                                </Box>
                                                            </TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </Paper>
                                )}
                            </>
                        ): activeView === 'history' ? (
                            <Box sx={{ backgroundColor: 'white', p: 3, borderRadius: 2, boxShadow: 1 }}>
                                <Typography variant="h4" align="center" gutterBottom sx={{ color: theme.palette.primary.main }}>
                                    Historique des Réservations
                                </Typography>
                                <Typography variant="body1" align="center" color="textSecondary" paragraph>
                                    Voici l'historique de vos réservations passées.
                                </Typography>
                                <Consulte />
                                <Box sx={{ p: 2, textAlign: 'center', mt: 4 }}>
                                    <Typography variant="body1" color="textSecondary">
                                        Aucun historique disponible pour le moment.
                                    </Typography>
                                </Box>
                            </Box>
                        ): activeView === 'profil' ? (<Profile />):null}

                            </Container>

                    {/* Dialogue de confirmation de réservation */}
                    {selectedDriver && (
                        <AvailabilityDialog
                            open={Boolean(selectedDriver)}
                            driver={selectedDriver}
                            onClose={() => setSelectedDriver(null)}
                            onConfirm={handleConfirmReservation}
                        />
                    )}

                    {/* Dialogue d'annulation de réservation */}
                    <DeleteReservationDialog
                        open={openCancelDialog}
                        onClose={() => setOpenCancelDialog(false)}
                        onConfirm={handleConfirmCancelReservation}
                    />
                </Box>
            </Box>
        </ThemeProvider>
    );
}