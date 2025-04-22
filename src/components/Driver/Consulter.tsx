import { useState, useEffect } from "react";
import {
    Container,
    Typography,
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
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Divider
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import RouteIcon from '@mui/icons-material/Route';
import EventSeatIcon from '@mui/icons-material/EventSeat';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ScheduleIcon from '@mui/icons-material/Schedule';
import EventIcon from '@mui/icons-material/Event';
import PaymentIcon from '@mui/icons-material/Payment';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import { useNavigate, useParams } from "react-router-dom";
import {cancelReservation, fetchReservationDetails, ReservationDetails} from "../../api";


const theme = createTheme({
    palette: {
        primary: { main: '#1976d2' },
        secondary: { main: '#dc004e' },
        background: { default: '#f5f5f5' }
    },
    typography: {
        h4: { fontWeight: 600, color: '#2c3e50' },
        body1: { color: '#34495e' }
    }
});

export default function Consulte() {
    const [reservation, setReservation] = useState<ReservationDetails | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [openCancelDialog, setOpenCancelDialog] = useState(false);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const navigate = useNavigate();
    const { reservationId } = useParams(); // ID dynamique depuis l'URL
    const muiTheme = useTheme();

    useEffect(() => {
        const getReservation = async () => {
            try {
                if (reservationId) {
                    const data = await fetchReservationDetails(Number(reservationId));
                    setReservation(data);
                } else {
                    setError("ID de réservation manquant.");
                }
            } catch (err) {
                setError("Erreur lors du chargement de la réservation");
            } finally {
                setIsLoading(false);
            }
        };

        getReservation();
    }, [reservationId]);

    const handleMenu = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
    const handleClose = () => setAnchorEl(null);
    const handleLogout = () => navigate('/client/auth/SignIn');
    const handleBack = () => navigate('/availability');

    const handleCancelReservation = () => setOpenCancelDialog(true);

    const handleConfirmCancel = async () => {
        try {
            if (reservation) {
                await cancelReservation(reservation.id);
                setOpenCancelDialog(false);
                navigate('/availability');
            }
        } catch (err) {
            console.error("Erreur lors de l'annulation", err);
        }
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
                            onClick={handleBack}
                        >
                            <ArrowBackIcon />
                        </IconButton>
                        <Typography variant="h6" sx={{ flexGrow: 1 }}>Louage</Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Avatar sx={{ bgcolor: 'secondary.main', mr: 1 }}><PersonIcon /></Avatar>
                            <Typography variant="subtitle1" sx={{ mr: 2 }}>Utilisateur</Typography>
                            <IconButton onClick={handleMenu} color="inherit">
                                <AccountCircleIcon fontSize="large" />
                            </IconButton>
                            <Menu
                                anchorEl={anchorEl}
                                open={Boolean(anchorEl)}
                                onClose={handleClose}
                                anchorOrigin={{ vertical: "top", horizontal: "right" }}
                                transformOrigin={{ vertical: "top", horizontal: "right" }}
                            >
                                <MenuItem onClick={handleClose}>Profil</MenuItem>
                                <MenuItem onClick={handleLogout}>Déconnexion</MenuItem>
                            </Menu>
                        </Box>
                    </Toolbar>
                </AppBar>

                <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
                    {isLoading ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                            <CircularProgress size={60} />
                        </Box>
                    ) : error ? (
                        <Box sx={{ backgroundColor: 'error.light', p: 2, borderRadius: 1, textAlign: 'center' }}>
                            <Typography variant="body1" color="error.dark">{error}</Typography>
                            <Button variant="contained" color="primary" onClick={() => window.location.reload()} sx={{ mt: 2 }}>Réessayer</Button>
                        </Box>
                    ) : reservation ? (
                        <Box component="section" sx={{ backgroundColor: 'white', borderRadius: 2, overflow: 'hidden', boxShadow: 3 }}>
                            <Box sx={{ backgroundColor: theme.palette.primary.main, p: 3, color: 'white', textAlign: 'center' }}>
                                <Typography variant="h4" gutterBottom>Détails de votre réservation</Typography>
                                <Chip
                                    label={reservation.status.toUpperCase()}
                                    color={reservation.status === "confirmée" ? "success" : "warning"}
                                    sx={{ color: 'white', fontWeight: 'bold', fontSize: '0.9rem' }}
                                />
                            </Box>

                            <Box sx={{ p: 3 }}>
                                {/* Conducteur & Véhicule */}
                                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: theme.palette.primary.main }}>
                                    <DirectionsCarIcon sx={{ mr: 1 }} /> Conducteur et véhicule
                                </Typography>
                                <List>
                                    <ListItem>
                                        <ListItemIcon>
                                            <Avatar sx={{ bgcolor: 'secondary.main' }}>
                                                {reservation.driver.firstName[0]}{reservation.driver.lastName[0]}
                                            </Avatar>
                                        </ListItemIcon>
                                        <ListItemText primary={`${reservation.driver.firstName} ${reservation.driver.lastName}`} secondary="Conducteur" />
                                    </ListItem>
                                    <ListItem>
                                        <ListItemIcon><PhoneIcon color="primary" /></ListItemIcon>
                                        <ListItemText primary={reservation.driver.phone} secondary="Contact" />
                                    </ListItem>
                                    <ListItem>
                                        <ListItemIcon><DirectionsCarIcon color="primary" /></ListItemIcon>
                                        <ListItemText primary={`${reservation.vehicle.model} (${reservation.vehicle.color})`} secondary={`Immatriculation : ${reservation.vehicle.licensePlate}`} />
                                    </ListItem>
                                </List>

                                <Divider sx={{ my: 2 }} />

                                {/* Trajet */}
                                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: theme.palette.primary.main }}>
                                    <RouteIcon sx={{ mr: 1 }} /> Trajet
                                </Typography>
                                <List>
                                    <ListItem>
                                        <ListItemIcon><LocationOnIcon color="primary" /></ListItemIcon>
                                        <ListItemText primary={reservation.route.departure} secondary="Point de départ" />
                                    </ListItem>
                                    <ListItem>
                                        <ListItemIcon><LocationOnIcon color="primary" /></ListItemIcon>
                                        <ListItemText primary={reservation.route.destination} secondary="Destination" />
                                    </ListItem>
                                    <ListItem>
                                        <ListItemIcon><EventIcon color="primary" /></ListItemIcon>
                                        <ListItemText primary={new Date(reservation.route.date).toLocaleDateString('fr-FR', {
                                            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                                        })} secondary="Date du trajet" />
                                    </ListItem>
                                    <ListItem>
                                        <ListItemIcon><ScheduleIcon color="primary" /></ListItemIcon>
                                        <ListItemText primary={`${reservation.route.departureTime} - ${reservation.route.arrivalTime}`} secondary="Heures de départ et d'arrivée" />
                                    </ListItem>
                                </List>

                                <Divider sx={{ my: 2 }} />

                                {/* Paiement */}
                                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: theme.palette.primary.main }}>
                                    <PaymentIcon sx={{ mr: 1 }} /> Paiement
                                </Typography>
                                <List>
                                    <ListItem>
                                        <ListItemText primary={`${reservation.price} €`} secondary="Prix total" sx={{ textAlign: 'right' }} />
                                    </ListItem>
                                    <ListItem>
                                        <ListItemText primary={`${reservation.seatsReserved} place(s)`} secondary="Nombre de places réservées" sx={{ textAlign: 'right' }} />
                                    </ListItem>
                                </List>

                                {/* Boutons */}
                                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, gap: 2 }}>
                                    <Button variant="outlined" color="primary" onClick={handleBack}>Retour</Button>
                                    <Button variant="contained" color="error" onClick={handleCancelReservation}>Annuler la réservation</Button>
                                </Box>
                            </Box>
                        </Box>
                    ) : null}
                </Container>

                {/* Dialog d'annulation */}
                <Dialog open={openCancelDialog} onClose={() => setOpenCancelDialog(false)} maxWidth="sm" fullWidth>
                    <DialogTitle sx={{ backgroundColor: theme.palette.error.main, color: 'white' }}>Annuler la réservation</DialogTitle>
                    <DialogContent sx={{ pt: 3 }}>
                        <DialogContentText>Êtes-vous sûr de vouloir annuler cette réservation ?</DialogContentText>
                        {reservation && (
                            <Box sx={{ mt: 2, p: 2, backgroundColor: 'grey.50', borderRadius: 1 }}>
                                <Typography variant="body2"><strong>Conducteur:</strong> {reservation.driver.firstName} {reservation.driver.lastName}</Typography>
                                <Typography variant="body2"><strong>Trajet:</strong> {reservation.route.departure} → {reservation.route.destination}</Typography>
                                <Typography variant="body2"><strong>Date:</strong> {new Date(reservation.route.date).toLocaleDateString('fr-FR')} à {reservation.route.departureTime}</Typography>
                            </Box>
                        )}
                        <DialogContentText sx={{ mt: 2 }}>Cette action est irréversible.</DialogContentText>
                    </DialogContent>
                    <DialogActions sx={{ p: 2 }}>
                        <Button onClick={() => setOpenCancelDialog(false)} color="primary" variant="outlined">Non, garder</Button>
                        <Button onClick={handleConfirmCancel} color="error" variant="contained" autoFocus>Oui, annuler</Button>
                    </DialogActions>
                </Dialog>
            </Box>
        </ThemeProvider>
    );
}
