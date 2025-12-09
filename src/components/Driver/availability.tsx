import React, { useState, useEffect } from "react";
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
    Avatar,
    Chip,
    useTheme,
    ThemeProvider,
    createTheme,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Drawer,
    Divider,
    Alert, Badge, Menu, MenuItem, Stack, Grid
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import RouteIcon from '@mui/icons-material/Route';
import EventSeatIcon from '@mui/icons-material/EventSeat';
import HistoryIcon from '@mui/icons-material/History';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import { useNavigate } from "react-router-dom";
import {
    Client,
    Driver,
    fetchPlacesAvailable,
    notification,
    useDrivers,
    useVehicles,
    useRoutes,
    useNotifications,
    useAcceptClient,
    useRefuseClient,
    useAccept,
    useRefuse,
    useNotificationsAccept,
    useNotificationsRefus
} from "../../api";
import AvailabilityDialog from "./availabilityDialog";
import DeleteReservationDialog from "./deleteReservation";
import Profile from "../Client/auth/profile";
import Consulte from "./Consulter";
import { useAuth } from "../../context/AuthContext";
import {Notifications} from "@mui/icons-material";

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
interface Notification {
    id: string;
    message: string;
    date: Date | string;
}
export default function Availability() {
    const { data: drivers, isLoading, error, refetch } = useDrivers();
    const [updatedDrivers, setUpdatedDrivers] = useState<Driver[]>([]);
    const { data: vehicles = [] } = useVehicles();
    const { data: routes = [] } = useRoutes();
    const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
    const [reservationConfirmedDriver, setReservationConfirmedDriver] = useState<Driver | null>(null);
    const [openCancelDialog, setOpenCancelDialog] = useState(false);
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(true);
    const [activeView, setActiveView] = useState('reservation');
    const [fetchError, setFetchError] = useState<string | null>(null);
    const { currentUser: client } = useAuth();

    const { data: notificationsAcc = [] } = useNotificationsAccept();
    const { data: notificationsR = [] } = useNotificationsRefus();

  const not = notificationsAcc.length + notificationsR.length;

    const [notifAnchorEl, setNotifAnchorEl] = useState<null | HTMLElement>(null);
    const openNotifMenu = Boolean(notifAnchorEl);
    const handleNotifMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => setNotifAnchorEl(event.currentTarget);
    const handleNotifMenuClose = () => setNotifAnchorEl(null);

    const navigate = useNavigate();


    useEffect(() => {
        const fetchData = async () => {
            try {
                if (!drivers || drivers.length === 0) return;

                const updatedDriversWithPlaces = await Promise.all(drivers.map(async (driver) => {
                    if (!driver.vehicle?.id) return driver;

                    const placesData = await fetchPlacesAvailable(driver.vehicle.id);

                    return {
                        ...driver,
                        totalPlaces: driver.vehicle.numbrPlaces,
                        reserved_places: placesData.reserved_places || 0,
                        availablePlaces: placesData.availablePlaces || 0,
                    };
                }));

                setUpdatedDrivers(updatedDriversWithPlaces);
                setFetchError(null);
            } catch (error) {
                console.error("Error loading data:", error);
                setFetchError("Failed to load driver data. Please try again later.");
            }
        };

        fetchData();
    }, [drivers]);

    const handleOpenConfirmDialog = (driver: Driver) => {
        setSelectedDriver(driver);
        setOpenConfirmDialog(true);
    };

    const sendNotificationToDriver = async (driver: Driver) => {
        try {
            await notification(driver.routeId, "Votre réservation a été confirmée.");
        } catch (err) {
            console.error("Error sending notification", err);
        }
    };

    // const handleConfirmReservation = async (seats: number) => {
    //     if (selectedDriver && client) {
    //         try {
    //             const updatedDriversList = updatedDrivers.map(driver =>
    //                 driver.id === selectedDriver.id
    //                     ? {
    //                         ...driver,
    //                         availablePlaces: driver.availablePlaces - seats,
    //                         reserved_places: driver.reserved_places + seats,
    //                     }
    //                     : driver
    //             );
    //
    //             setUpdatedDrivers(updatedDriversList);
    //
    //             await sendNotificationToDriver(selectedDriver);
    //             setReservationConfirmedDriver(selectedDriver);
    //             setSelectedDriver(null);
    //             setOpenConfirmDialog(false);
    //         } catch (error) {
    //             console.error("Reservation error:", error);
    //             setFetchError("Failed to complete reservation. Please try again.");
    //         }
    //     }
    // };
    const handleConfirmReservation = async (seats: number) => {
        if (selectedDriver && client) {
            try {
                // Mettre à jour les places disponibles
                const updatedDriversList = updatedDrivers.map(driver =>
                    driver.id === selectedDriver.id
                        ? {
                            ...driver,
                            availablePlaces: driver.availablePlaces - seats,
                            reserved_places: driver.reserved_places + seats,
                        }
                        : driver
                );

                setUpdatedDrivers(updatedDriversList);

                // Envoyer notification au client
                // await notification(client.id, `Demande envoyée à ${selectedDriver.username}. En attente de confirmation.`);

                // Envoyer notification au conducteur
                await notification(selectedDriver.id, `Nouvelle demande de réservation de ${client.username}`);

                setReservationConfirmedDriver(selectedDriver);
                setSelectedDriver(null);
                setOpenConfirmDialog(false);

            } catch (error) {
                console.error("Reservation error:", error);
                setFetchError("Échec de la réservation. Veuillez réessayer.");
            }
        }
    };
    const handleCancelReservation = () => {
        setOpenCancelDialog(true);
    };

    const handleConfirmCancelReservation = () => {
        if (reservationConfirmedDriver) {
            const updatedDriversList = updatedDrivers.map(driver =>
                driver.id === reservationConfirmedDriver.id
                    ? {
                        ...driver,
                        availablePlaces: driver.availablePlaces + 1,
                        reserved_places: driver.reserved_places - 1,
                    }
                    : driver
            );

            setUpdatedDrivers(updatedDriversList);
            setReservationConfirmedDriver(null);
            setOpenCancelDialog(false);
        }
    };

    const handleLogout = () => {
        navigate('/client/auth/SignIn');
    };

    const handleProfile = () => {
        setActiveView('profile');
    }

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
                        selected={activeView === 'profile'}
                        onClick={handleProfile}
                    >
                        <ListItemIcon>
                            <PersonIcon color={activeView === 'profile' ? 'primary' : 'inherit'} />
                        </ListItemIcon>
                        <ListItemText primary="Profile" />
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
                        <ListItemText primary="Reservation" />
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
                    <ListItemButton onClick={handleLogout}>
                        <ListItemIcon>
                            <LogoutIcon />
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
                <Drawer
                    anchor="left"
                    open={drawerOpen}
                    onClose={toggleDrawer(false)}
                    variant="persistent"
                >
                    {drawerContent}
                </Drawer>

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
                                Transport App
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <IconButton color="inherit" onClick={handleNotifMenuOpen}>
                                    <Badge
                                        badgeContent={not}
                                        color="error"
                                    >
                                        <Notifications />
                                    </Badge>
                                </IconButton>
                                <Menu
                                    anchorEl={notifAnchorEl}
                                    open={openNotifMenu}
                                    onClose={handleNotifMenuClose}
                                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                                    transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                                    sx={{ maxWidth: 400 }}
                                >
                                    {/* Section Notifications Acceptées */}
                                    <MenuItem disabled sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                        Acceptées ({notificationsAcc.length})
                                    </MenuItem>
                                    {notificationsAcc.length > 0 ? (
                                        notificationsAcc.map((notif) => (
                                            <MenuItem key={`accept-${notif.id}`}>
                                                <ListItemText
                                                    primary={notif.message}
                                                    secondary={new Date(notif.date).toLocaleString()}
                                                />
                                            </MenuItem>
                                        ))
                                    ) : (
                                        <MenuItem disabled>Aucune notification acceptée</MenuItem>
                                    )}

                                    <Divider />

                                    {/* Section Notifications Refusées */}
                                    <MenuItem disabled sx={{ fontWeight: 'bold', color: 'error.main' }}>
                                        Refusées ({notificationsR.length})
                                    </MenuItem>
                                    {notificationsR.length > 0 ? (
                                        notificationsR.map((notif) => (
                                            <MenuItem key={`refuse-${notif.id}`}>
                                                <ListItemText
                                                    primary={notif.message}
                                                    secondary={new Date(notif.date).toLocaleString()}
                                                />
                                            </MenuItem>
                                        ))
                                    ) : (
                                        <MenuItem disabled>Aucune notification refusée</MenuItem>
                                    )}
                                </Menu>
                                {/*<Menu*/}
                                {/*    anchorEl={notifAnchorEl}*/}
                                {/*    open={openNotifMenu}*/}
                                {/*    onClose={handleNotifMenuClose}*/}
                                {/*    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}*/}
                                {/*    transformOrigin={{ vertical: 'top', horizontal: 'right' }}*/}
                                {/*    sx={{ maxWidth: 400 }}*/}
                                {/*>*/}
                                {/*    /!* Notifications en attente *!/*/}
                                {/*    {pendingNotifications.length > 0 && (*/}
                                {/*        <>*/}
                                {/*            <MenuItem disabled sx={{ fontWeight: 'bold' }}>*/}
                                {/*                Demandes en attente*/}
                                {/*            </MenuItem>*/}
                                {/*            {pendingNotifications.map((notif) => (*/}
                                {/*                <MenuItem*/}
                                {/*                    key={`pending-${notif.id}`}*/}
                                {/*                    sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}*/}
                                {/*                >*/}
                                {/*                    <ListItemText*/}
                                {/*                        primary={notif.message}*/}
                                {/*                        secondary={new Date(notif.date).toLocaleString()}*/}
                                {/*                    />*/}
                                {/*                </MenuItem>*/}
                                {/*            ))}*/}
                                {/*        </>*/}
                                {/*    )}*/}

                                {/*    /!* Notifications acceptées *!/*/}
                                {/*    {acceptedNotifications.length > 0 && (*/}
                                {/*        <>*/}
                                {/*            <Divider />*/}
                                {/*            <MenuItem disabled sx={{ fontWeight: 'bold', color: 'success.main' }}>*/}
                                {/*                Demandes acceptées*/}
                                {/*            </MenuItem>*/}
                                {/*            {acceptedNotifications.map((notif) => (*/}
                                {/*                <MenuItem*/}
                                {/*                    key={`accept-${notif.id}`}*/}
                                {/*                    sx={{*/}
                                {/*                        display: 'flex',*/}
                                {/*                        flexDirection: 'column',*/}
                                {/*                        alignItems: 'flex-start',*/}
                                {/*                        color: 'success.main',*/}
                                {/*                    }}*/}
                                {/*                >*/}
                                {/*                    <ListItemText*/}
                                {/*                        primary={notif.message}*/}
                                {/*                        secondary={new Date(notif.date).toLocaleString()}*/}
                                {/*                    />*/}
                                {/*                </MenuItem>*/}
                                {/*            ))}*/}
                                {/*        </>*/}
                                {/*    )}*/}

                                {/*    /!* Notifications refusées *!/*/}
                                {/*    {refusedNotifications.length > 0 && (*/}
                                {/*        <>*/}
                                {/*            <Divider />*/}
                                {/*            <MenuItem disabled sx={{ fontWeight: 'bold', color: 'error.main' }}>*/}
                                {/*                Demandes refusées*/}
                                {/*            </MenuItem>*/}
                                {/*            {refusedNotifications.map((notif) => (*/}
                                {/*                <MenuItem*/}
                                {/*                    key={`refuse-${notif.id}`}*/}
                                {/*                    sx={{*/}
                                {/*                        display: 'flex',*/}
                                {/*                        flexDirection: 'column',*/}
                                {/*                        alignItems: 'flex-start',*/}
                                {/*                        color: 'error.main',*/}
                                {/*                    }}*/}
                                {/*                >*/}
                                {/*                    <ListItemText*/}
                                {/*                        primary={notif.message}*/}
                                {/*                        secondary={new Date(notif.date).toLocaleString()}*/}
                                {/*                    />*/}
                                {/*                </MenuItem>*/}
                                {/*            ))}*/}
                                {/*        </>*/}
                                {/*    )}*/}

                                {/*    /!*{notifications.length === 0 && (*!/*/}
                                {/*    /!*    <MenuItem disabled>Aucune notification</MenuItem>*!/*/}
                                {/*    /!*)}*!/*/}
                                {/*</Menu>*/}
                                {/*<Menu*/}
                                {/*    anchorEl={notifAnchorEl}*/}
                                {/*    open={openNotifMenu}*/}
                                {/*    onClose={handleNotifMenuClose}*/}
                                {/*    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}*/}
                                {/*    transformOrigin={{ vertical: 'top', horizontal: 'right' }}*/}
                                {/*    sx={{ maxWidth: 400 }}*/}
                                {/*>*/}


                                {/*    /!* Notifications d'acceptation *!/*/}
                                {/*    {acceptNotification.length > 0 && (*/}
                                {/*        <>*/}
                                {/*            <MenuItem disabled sx={{ fontWeight: 'bold' }}>*/}
                                {/*                Demandes acceptées*/}
                                {/*            </MenuItem>*/}
                                {/*            {acceptNotification.map((notif:any) => (*/}
                                {/*                <MenuItem*/}
                                {/*                    key={`accept-${notif.id}`}*/}
                                {/*                    sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}*/}
                                {/*                >*/}
                                {/*                    <ListItemText*/}
                                {/*                        primary={notif.message}*/}
                                {/*                        secondary={new Date(notif.date).toLocaleString()}*/}
                                {/*                    />*/}
                                {/*                </MenuItem>*/}
                                {/*            ))}*/}
                                {/*        </>*/}
                                {/*    )}*/}

                                {/*    /!* Notifications de refus *!/*/}
                                {/*    {refuseNotification.length > 0 && (*/}
                                {/*        <>*/}
                                {/*            <MenuItem disabled sx={{ fontWeight: 'bold', color: 'error.main' }}>*/}
                                {/*                Demandes refusées*/}
                                {/*            </MenuItem>*/}
                                {/*            {refuseNotification.map((notif:any) => (*/}
                                {/*                <MenuItem*/}
                                {/*                    key={`refuse-${notif.id}`}*/}
                                {/*                    sx={{*/}
                                {/*                        display: 'flex',*/}
                                {/*                        flexDirection: 'column',*/}
                                {/*                        alignItems: 'flex-start',*/}
                                {/*                        color: 'error.main',*/}
                                {/*                    }}*/}
                                {/*                >*/}
                                {/*                    <ListItemText*/}
                                {/*                        primary={notif.message}*/}
                                {/*                        secondary={new Date(notif.date).toLocaleString()}*/}
                                {/*                    />*/}
                                {/*                </MenuItem>*/}
                                {/*            ))}*/}
                                {/*        </>*/}
                                {/*    )}*/}
                                {/*</Menu>*/}


                                <Avatar sx={{ bgcolor: 'secondary.main', mr: 1 }}>
                                    <PersonIcon />
                                </Avatar>
                                <Typography variant="subtitle1" sx={{ mr: 2 }}>
                                    {client?.username}
                                </Typography>
                            </Box>
                            {/*<Box sx={{ display: 'flex', alignItems: 'center' }}>*/}
                            {/*    <IconButton color="inherit" onClick={handleNotifMenuOpen}>*/}
                            {/*        <Badge badgeContent={notificationsAccept.lenght + notificationsRefus.length} color="error">*/}
                            {/*            <Notifications />*/}
                            {/*        </Badge>*/}
                            {/*    </IconButton>*/}

                            {/*    <Menu*/}
                            {/*        anchorEl={notifAnchorEl}*/}
                            {/*        open={openNotifMenu}*/}
                            {/*        onClose={handleNotifMenuClose}*/}
                            {/*        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}*/}
                            {/*        transformOrigin={{ vertical: 'top', horizontal: 'right' }}*/}
                            {/*        sx={{ maxWidth: 400 }}*/}
                            {/*    >*/}
                            {/*        {notificationsAccept.length > 0 ? (*/}
                            {/*            notificationsAccept.map((notif) => {*/}
                            {/*                return (*/}
                            {/*                    <MenuItem*/}
                            {/*                        key={notif.id}*/}
                            {/*                        sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}*/}
                            {/*                    >*/}
                            {/*                        <ListItemText*/}
                            {/*                            primary={notif.message}*/}
                            {/*                            secondary={new Date(notif.date).toLocaleString()}*/}
                            {/*                        />*/}

                            {/*                    </MenuItem>*/}
                            {/*                );*/}
                            {/*            })*/}
                            {/*        ) : (*/}
                            {/*            <MenuItem disabled>Aucune notification</MenuItem>*/}
                            {/*        )}*/}
                            {/*    </Menu>*/}

                            {/*    <Avatar sx={{ bgcolor: 'secondary.main', mr: 1 }}>*/}
                            {/*        <PersonIcon />*/}
                            {/*    </Avatar>*/}
                            {/*    <Typography variant="subtitle1" sx={{ mr: 2 }}>*/}
                            {/*        {client?.username}*/}
                            {/*    </Typography>*/}
                            {/*</Box>*/}
                        </Toolbar>
                    </AppBar>

                    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                        {fetchError && (
                            <Alert severity="error" sx={{ mb: 3 }}>
                                {fetchError}
                            </Alert>
                        )}

                        {activeView === 'reservation' ? (
                            <>
                                <Box sx={{ backgroundColor: 'white', p: 3, borderRadius: 2, boxShadow: 1, mb: 3 }}>
                                    <Typography variant="h4" align="center" gutterBottom sx={{ color: theme.palette.primary.main }}>
                                        Disponibilité des conducteurs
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
                                                            <RouteIcon sx={{ mr: 1 }} /> Emplacement
                                                        </TableCell>
                                                        <TableCell align="center" sx={{ color: 'white' }}>
                                                            <PhoneIcon sx={{ mr: 1 }} /> Contact
                                                        </TableCell>
                                                        <TableCell align="center" sx={{ color: 'white' }}>
                                                            <EventSeatIcon sx={{ mr: 1 }} /> Places disponibles
                                                        </TableCell>
                                                        <TableCell align="center" sx={{ color: 'white' }}>Actions</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {updatedDrivers.map((driver) => {
                                                        const vehicle = vehicles.find(v => v.id === driver.vehicle?.id);
                                                        const driverRoute = routes.find(r => r.id === driver.route?.id);

                                                        return (
                                                            <TableRow key={driver.id} hover>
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
                                                                        label={vehicle ? `${vehicle.plate}` : '--'}
                                                                        color="primary"
                                                                        variant="outlined"
                                                                    />
                                                                </TableCell>
                                                                <TableCell align="center">
                                                                    {/*<Grid item xs={6}>*/}
                                                                    {/*    <Typography variant="body2">*/}
                                                                    {/*        /!*<PeopleIcon fontSize="small" color="warning" sx={{ verticalAlign: 'middle', mr: 0.5 }} />*!/*/}
                                                                    {/*        {driver ?  driver.username || driver.email : '--'}*/}
                                                                    {/*    </Typography>*/}
                                                                    {/*</Grid>*/}

                                                                        <Chip
                                                                            label={vehicle ? `${vehicle.location}` : '--'}
                                                                            color="info"
                                                                            variant="outlined"
                                                                        />

                                                                </TableCell>
                                                                <TableCell align="center">
                                                                    <Button variant="text" startIcon={<PhoneIcon />} href={`tel:${driver.phone}`}>
                                                                        {driver.phone}
                                                                    </Button>
                                                                </TableCell>
                                                                <TableCell align="center">
                                                                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                                        <Chip
                                                                            label={`${driver.availablePlaces} / ${vehicle?.numbrPlaces}` || '--'}
                                                                            color={driver.availablePlaces > 0 ? 'success' : 'error'}
                                                                            variant="outlined"
                                                                            sx={{ mb: 1 }}
                                                                        />
                                                                        <Typography variant="caption" color="text.secondary">
                                                                            {driver.reserved_places} réservées
                                                                        </Typography>
                                                                    </Box>
                                                                </TableCell>
                                                                <TableCell align="center">
                                                                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                                                        {/*{reservationConfirmedDriver?.id === driver.id ? (*/}
                                                                        {/*    <Button variant="contained" color="error" onClick={handleCancelReservation}>*/}
                                                                        {/*        Annuler*/}
                                                                        {/*    </Button>*/}
                                                                        {/*) : (*/}
                                                                            <Button
                                                                                variant="contained"
                                                                                color="primary"
                                                                                disabled={driver.availablePlaces <= 0}
                                                                                onClick={() => handleOpenConfirmDialog(driver)}
                                                                            >
                                                                                Réserver
                                                                            </Button>
                                                                        {/*)}*/}
                                                                    </Box>
                                                                </TableCell>
                                                            </TableRow>
                                                        );
                                                    })}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </Paper>
                                )}
                            </>
                        ) : activeView === 'history' && client ? (
                            <Box sx={{ backgroundColor: 'white', p: 3, borderRadius: 2, boxShadow: 1 }}>
                                <Typography variant="h4" align="center" gutterBottom sx={{ color: theme.palette.primary.main }}>
                                    Historique des réservations
                                </Typography>
                                <Typography variant="body1" align="center" color="textSecondary" paragraph>
                                    Votre historique de réservations passées.
                                </Typography>
                                <Consulte clientId={client.id} />
                            </Box>
                        ) : activeView === 'profile' ? (
                            <Profile />
                        ) : null}
                    </Container>

                    <AvailabilityDialog
                        open={openConfirmDialog}
                        driver={selectedDriver}
                        client={client}
                        onClose={() => setOpenConfirmDialog(false)}
                        onConfirm={handleConfirmReservation}
                    />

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


