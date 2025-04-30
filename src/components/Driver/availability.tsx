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
    Alert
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
import { fetchPlacesAvailable, getAvailablePlaces, notification, useDrivers } from "../../api";
import AvailabilityDialog from "./availabilityDialog";
import DeleteReservationDialog from "./deleteReservation";
import Profile from "../Client/auth/profile";
import Consulte from "./Consulter";
import { useAuth } from "../../context/AuthContext";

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
    const [drawerOpen, setDrawerOpen] = useState(true);
    const [activeView, setActiveView] = useState('reservation');
    const [fetchError, setFetchError] = useState<string | null>(null);

    const navigate = useNavigate();
    const muiTheme = useTheme();
    const { currentUser: client } = useAuth();

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (!drivers) return;

                const placesData = await fetchPlacesAvailable();

                // Vérifier si la réponse est valide
                if (!Array.isArray(placesData)) {
                    throw new Error("Invalid data format received from API");
                }

                const mergedDrivers = drivers.map(driver => {
                    const placeInfo = placesData.find((item: any) =>
                        item.vehicleId === driver.vehicle?.id
                    );

                    return {
                        ...driver,
                        totalPlaces: placeInfo?.totalPlaces ?? driver.vehicle?.numbrPlaces ?? 0,
                        reservedPlaces: placeInfo?.reservedPlaces ?? 0,
                        availablePlaces: placeInfo?.availablePlaces ?? (driver.vehicle?.numbrPlaces ?? 0),
                    };
                });

                setUpdatedDrivers(mergedDrivers);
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

    const handleConfirmReservation = async () => {
        if (selectedDriver) {
            try {
                // Simuler une requête API
                await new Promise(resolve => setTimeout(resolve, 1000));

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
                setOpenConfirmDialog(false);

            } catch (error) {
                console.error("Reservation error:", error);
                setFetchError("Failed to complete reservation. Please try again.");
            }
        }
    };

    const handleCancelReservation = () => {
        setOpenCancelDialog(true);
    };

    const handleConfirmCancelReservation = () => {
        if (reservationConfirmedDriver) {
            const updatedDriversList = updatedDrivers.map(driver =>
                driver.username === reservationConfirmedDriver.username
                    ? {
                        ...driver,
                        availablePlaces: (driver.availablePlaces || 0) + 1,
                        reservedPlaces: (driver.reservedPlaces || 0) - 1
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
                        <ListItemText primary="History" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton onClick={handleLogout}>
                        <ListItemIcon>
                            <LogoutIcon />
                        </ListItemIcon>
                        <ListItemText primary="Logout" />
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
                                <Avatar sx={{ bgcolor: 'secondary.main', mr: 1 }}>
                                    <PersonIcon />
                                </Avatar>
                                <Typography variant="subtitle1" sx={{ mr: 2 }}>
                                    {client && client.username}
                                </Typography>
                            </Box>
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
                                        Driver Availability
                                    </Typography>
                                    <Typography variant="body1" align="center" color="textSecondary" paragraph>
                                        Check available drivers and book your seat for your trip.
                                    </Typography>
                                </Box>

                                {isLoading ? (
                                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                                        <CircularProgress size={60} />
                                    </Box>
                                ) : error ? (
                                    <Box sx={{ backgroundColor: 'error.light', p: 2, borderRadius: 1, textAlign: 'center' }}>
                                        <Typography variant="body1" color="error.dark">
                                            Error loading drivers. Please try again.
                                        </Typography>
                                        <Button variant="contained" color="primary" onClick={() => refetch()} sx={{ mt: 2 }}>
                                            Retry
                                        </Button>
                                    </Box>
                                ) : updatedDrivers.length === 0 ? (
                                    <Box sx={{ backgroundColor: 'grey.100', p: 3, borderRadius: 1, textAlign: 'center' }}>
                                        <Typography variant="body1" color="textSecondary">
                                            No drivers available at the moment.
                                        </Typography>
                                    </Box>
                                ) : (
                                    <Paper elevation={3} sx={{ borderRadius: 2 }}>
                                        <TableContainer>
                                            <Table>
                                                <TableHead>
                                                    <TableRow sx={{ backgroundColor: theme.palette.primary.main }}>
                                                        <TableCell align="left" sx={{ color: 'white' }}>
                                                            <PersonIcon sx={{ mr: 1 }} /> Driver
                                                        </TableCell>
                                                        <TableCell align="center" sx={{ color: 'white' }}>
                                                            <DirectionsCarIcon sx={{ mr: 1 }} /> Vehicle
                                                        </TableCell>
                                                        <TableCell align="center" sx={{ color: 'white' }}>
                                                            <PhoneIcon sx={{ mr: 1 }} /> Contact
                                                        </TableCell>
                                                        <TableCell align="center" sx={{ color: 'white' }}>
                                                            <EventSeatIcon sx={{ mr: 1 }} /> Seats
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
                                                            <TableCell align="center">
                                                                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                                    <Chip
                                                                        label={`${driver.availablePlaces || 0} / ${driver.totalPlaces || 0}`}
                                                                        color={driver.availablePlaces! > 0 ? 'success' : 'error'}
                                                                        variant="outlined"
                                                                        sx={{ mb: 1 }}
                                                                    />
                                                                    <Typography variant="caption" color="text.secondary">
                                                                        {driver.reservedPlaces || 0} reserved
                                                                    </Typography>
                                                                </Box>
                                                            </TableCell>
                                                            <TableCell align="center">
                                                                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                                                    {reservationConfirmedDriver?.username === driver.username ? (
                                                                        <Button variant="contained" color="error" onClick={handleCancelReservation}>
                                                                            Cancel
                                                                        </Button>
                                                                    ) : (
                                                                        <Button
                                                                            variant="contained"
                                                                            color="primary"
                                                                            disabled={!driver.availablePlaces || driver.availablePlaces <= 0}
                                                                            onClick={() => handleOpenConfirmDialog(driver)}
                                                                        >
                                                                            Book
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
                        ) : activeView === 'history' ? (
                            <Box sx={{ backgroundColor: 'white', p: 3, borderRadius: 2, boxShadow: 1 }}>
                                <Typography variant="h4" align="center" gutterBottom sx={{ color: theme.palette.primary.main }}>
                                    Reservation History
                                </Typography>
                                <Typography variant="body1" align="center" color="textSecondary" paragraph>
                                    Your past reservation history.
                                </Typography>
                                <Consulte />
                            </Box>
                        ) : activeView === 'profile' ? (
                            <Profile />
                        ) : null}
                    </Container>

                    <AvailabilityDialog
                        open={openConfirmDialog}
                        driver={selectedDriver}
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