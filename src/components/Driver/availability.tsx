import { useState, useEffect } from "react";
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
    createTheme, TextField
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import RouteIcon from '@mui/icons-material/Route';
import EventSeatIcon from '@mui/icons-material/EventSeat';
import { useNavigate } from "react-router-dom";
import { notification, useDrivers} from "../../api";
import AvailabilityDialog from "./availabilityDialog";
import DeleteReservationDialog from "./deleteReservation";

interface Driver {
    username: string;
    phone: string;
    routeId: number;
    vehicle: {
        id: number;
        numbrPlaces: number;
    };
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

    const navigate = useNavigate();
    const muiTheme = useTheme();

    useEffect(() => {
        if (drivers) {
            setUpdatedDrivers(drivers);
        }
    }, [drivers]);

    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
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
            const updatedDriver = {
                ...selectedDriver,
                vehicle: {
                    ...selectedDriver.vehicle,
                    numbrPlaces: selectedDriver.vehicle.numbrPlaces - 1
                }
            };

            const updatedDriversList = updatedDrivers.map((driver) =>
                driver.username === selectedDriver.username ? updatedDriver : driver
            );
            setUpdatedDrivers(updatedDriversList);

            await sendNotificationToDriver(selectedDriver);

            setReservationConfirmedDriver(updatedDriver);
            setSelectedDriver(null);
            refetch();
        }
    };

    const handleCancelReservation = () => {
        if (reservationConfirmedDriver) {
            const updatedDriver = {
                ...reservationConfirmedDriver,
                vehicle: {
                    ...reservationConfirmedDriver.vehicle,
                    numbrPlaces: reservationConfirmedDriver.vehicle.numbrPlaces + 1 // Ajouter une place disponible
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

        setReservationConfirmedDriver(null); // Réinitialiser la réservation confirmée
        setSelectedDriver(null); // Réinitialiser la sélection du conducteur
        setOpenCancelDialog(false);
    };

    const handleLogout = () => {
        navigate('/client/auth/SignIn');
    };
    return (
        <ThemeProvider theme={theme}>
            <Box sx={{ flexGrow: 1, minHeight: '100vh', backgroundColor: theme.palette.background.default }}>
                <AppBar position="static" elevation={1}>
                    <Toolbar>
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="menu"
                            sx={{ mr: 2 }}
                        >
                            <MenuIcon />
                        </IconButton>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            Covoiturage App
                        </Typography>

                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Avatar sx={{ bgcolor: 'secondary.main', mr: 1 }}>
                                <PersonIcon />
                            </Avatar>
                            <Typography variant="subtitle1" sx={{ mr: 2 }}>
                                Utilisateur
                            </Typography>
                            <IconButton
                                size="large"
                                aria-label="account of current user"
                                aria-controls="menu-appbar"
                                aria-haspopup="true"
                                onClick={handleMenu}
                                color="inherit"
                            >
                                <AccountCircleIcon fontSize="large" />
                            </IconButton>
                            <Menu
                                id="menu-appbar"
                                anchorEl={anchorEl}
                                anchorOrigin={{
                                    vertical: "top",
                                    horizontal: "right",
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: "top",
                                    horizontal: "right",
                                }}
                                open={Boolean(anchorEl)}
                                onClose={handleClose}
                            >
                                <MenuItem onClick={handleClose}>Profil</MenuItem>
                                <MenuItem onClick={handleLogout}>Déconnexion</MenuItem>
                            </Menu>
                        </Box>
                    </Toolbar>
                </AppBar>

                <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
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
                                            {/*<TableCell align="center" sx={{ color: 'white' }}>*/}
                                            {/*    <RouteIcon sx={{ mr: 1 }} /> Consulter*/}
                                            {/*</TableCell>*/}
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
                                                    <Chip
                                                        label={driver.vehicle?.numbrPlaces ?? 'N/A'}
                                                        color={driver.vehicle?.numbrPlaces! > 0 ? 'success' : 'error'}
                                                        variant="outlined"
                                                    />
                                                </TableCell>
                                                {/*<TableCell align="center">*/}
                                                {/*    <Button variant="outlined" startIcon={<RouteIcon />} onClick={handleClickConsulte}>*/}
                                                {/*        Consulter*/}
                                                {/*    </Button>*/}
                                                {/*</TableCell>*/}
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
        </ThemeProvider>
    );
}