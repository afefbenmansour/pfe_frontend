import React, { useState } from "react";
import {
    Box,
    Container,
    Paper,
    Typography,
    AppBar,
    Menu,
    MenuItem,
    Toolbar,
    IconButton,
    Select,
    TextField,
    Button,
    InputAdornment,
    Grid,
    Card,
    CardContent,
    Divider,
    Stepper,
    Step,
    StepLabel,
    CircularProgress, Stack, Chip, Badge, Avatar
} from "@mui/material";
import {
    GoogleMap,
    LoadScript,
    Autocomplete,
    Marker
} from "@react-google-maps/api";
import MenuIcon from "@mui/icons-material/Menu";
import {
    AccountCircle,
    LocationOn,
    Route,
    DirectionsBus,
    CheckCircle,
    ConfirmationNumber, DirectionsCar, Notifications
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import {useAuth} from "../../context/AuthContext";

const apiKey = "AIzaSyDnB5FuiHs6YAlsDx_o0drlGXLjfTmCThY";

interface Route {
    id: string;
    name: string;
    destination: string;
    trajets: Trajet[];
}

interface Trajet {
    id: string;
    name: string;
    price: number;
    availableSeats: number;
    departureTime: string;
}

export default function Reservation() {
    const [scriptLoaded, setScriptLoaded] = useState(false);
    const [scriptError, setScriptError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [activeStep, setActiveStep] = useState(0);
    const steps = ['Choisir destination', 'Sélectionner trajet', 'Confirmer réservation'];
    const [notifications, setNotifications] = React.useState([
        "Client 1 reserved a spot for Morning Ride",
        "Client 2 reserved a spot for Lunch Ride",
    ]);
    const [selectedLocation, setSelectedLocation] = useState({
        lat: 34,
        lng: 9,
        address: ""
    });
    const [route, setRoute] = useState("");
    const [trajet, setTrajet] = useState<Trajet | null>(null);
    const [availableRoutes, setAvailableRoutes] = useState<Route[]>([]);
    const [availableTrajets, setAvailableTrajets] = useState<Trajet[]>([]);
    const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);

    const allRoutes: Route[] = [
        {
            id: "1",
            name: "GP1",
            destination: "Gabès",
            trajets: [
                { id: "A1", name: "Gabès - Tunis", price: 25, availableSeats: 4, departureTime: "08:00" },
                { id: "A2", name: "Gabès - Sousse", price: 20, availableSeats: 2, departureTime: "10:30" },
                { id: "A3", name: "Gabès - Mednine", price: 15, availableSeats: 0, departureTime: "14:00" },
            ]
        },
        {
            id: "2",
            name: "Autoroute",
            destination: "Gabès",
            trajets: [
                { id: "B1", name: "Gabès - Tunis", price: 30, availableSeats: 3, departureTime: "07:00" },
                { id: "B2", name: "Gabès - Sousse", price: 22, availableSeats: 5, departureTime: "11:00" },
            ]
        },
    ];

    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const onLoad = (auto: google.maps.places.Autocomplete) => {
        setAutocomplete(auto);
    };

    const onPlaceChanged = () => {
        if (autocomplete) {
            const place = autocomplete.getPlace();
            if (place.geometry) {
                const location = {
                    lat: place.geometry.location?.lat() || 0,
                    lng: place.geometry.location?.lng() || 0,
                    address: place.formatted_address || ""
                };
                setSelectedLocation(location);
                findAvailableRoutes(location.address);
                setActiveStep(1);
            }
        }
    };

    const findAvailableRoutes = (address: string) => {
        setIsLoading(true);
        setTimeout(() => {
            const matchedRoutes = allRoutes.filter(route =>
                address.toLowerCase().includes(route.destination.toLowerCase())
            );
            setAvailableRoutes(matchedRoutes);
            setAvailableTrajets([]);
            setRoute("");
            setTrajet(null);
            setIsLoading(false);
        }, 1000);
    };

    const handleRouteChange = (e: any) => {
        const selectedRouteId = e.target.value;
        setRoute(selectedRouteId);
        const selectedRoute = allRoutes.find(r => r.id === selectedRouteId);
        if (selectedRoute) {
            setAvailableTrajets(selectedRoute.trajets);
            setTrajet(null);
        }
    };

    const handleTrajetChange = (e: any) => {
        const selectedTrajetId = e.target.value;
        const selected = availableTrajets.find(t => t.id === selectedTrajetId);
        setTrajet(selected || null);
        setActiveStep(2);
    };

    const handleConfirmReservation = () => {
        if (selectedLocation && route && trajet) {
            setIsLoading(true);
            setTimeout(() => {
                navigate("/availability", {
                    state: {
                        location: selectedLocation,
                        route,
                        trajet
                    }
                });
                setIsLoading(false);
            }, 1500);
        }
    };
    const { currentUser: client, loading,isAuthenticated } = useAuth();
    const {
        username = client?.username || "username non défini",
        name=client?.name || "Nom non défini",
        vehicleNumber = client?.vehicleNumber || 1234,
        phone = client?.phone || "Non renseigné",
        availableSeats = client?.availableSeats || 0,
        profilePhoto = client?.profilePhoto || ""
    } = client || {};
    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const renderStepContent = (step: number) => {
        switch (step) {
            case 0:
                return (
                    <Box sx={{ width: '100%' }}>
                        <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                            Où souhaitez-vous aller ?
                        </Typography>
                        <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
                            <TextField
                                fullWidth
                                placeholder="Entrez votre destination"
                                variant="outlined"
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LocationOn color="primary" />
                                        </InputAdornment>
                                    ),
                                    sx: {
                                        borderRadius: "12px",
                                        backgroundColor: "#f9f9f9"
                                    }
                                }}
                            />
                        </Autocomplete>
                    </Box>
                );

            case 1:
                return (
                    <Box sx={{ width: '100%' }}>
                        <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                            Choisissez votre trajet
                        </Typography>

                        <Select
                            fullWidth
                            value={route}
                            onChange={handleRouteChange}
                            displayEmpty
                            variant="outlined"
                            disabled={availableRoutes.length === 0 || isLoading}
                            sx={{ mb: 2 }}
                            startAdornment={
                                <InputAdornment position="start">
                                    <Route color="primary" />
                                </InputAdornment>
                            }
                        >
                            <MenuItem value="" disabled>
                                {availableRoutes.length === 0
                                    ? "Aucune route disponible"
                                    : "Sélectionnez une route"}
                            </MenuItem>
                            {availableRoutes.map((route) => (
                                <MenuItem key={route.id} value={route.id}>
                                    {route.name} - {route.destination}
                                </MenuItem>
                            ))}
                        </Select>

                        {route && (
                            <Select
                                fullWidth
                                value={trajet?.id || ""}
                                onChange={handleTrajetChange}
                                displayEmpty
                                variant="outlined"
                                disabled={availableTrajets.length === 0 || isLoading}
                                startAdornment={
                                    <InputAdornment position="start">
                                        <DirectionsBus color="primary" />
                                    </InputAdornment>
                                }
                            >
                                <MenuItem value="" disabled>
                                    {availableTrajets.length === 0
                                        ? "Sélectionnez d'abord une route"
                                        : "Choisissez un trajet"}
                                </MenuItem>
                                {availableTrajets.map((trajet) => (
                                    <MenuItem
                                        key={trajet.id}
                                        value={trajet.id}
                                        disabled={trajet.availableSeats === 0}
                                    >
                                        {trajet.name} - {trajet.departureTime} - {trajet.price}€
                                        {trajet.availableSeats === 0 ? " (Complet)" : ` (${trajet.availableSeats} places)`}
                                    </MenuItem>
                                ))}
                            </Select>
                        )}
                    </Box>
                );

            case 2:
                return (
                    <Box sx={{ width: '100%' }}>
                        <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                            Confirmez votre réservation
                        </Typography>

                        <Card sx={{ mb: 3 }}>
                            <CardContent>
                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                                    Détails du trajet
                                </Typography>
                                <Typography>
                                    <strong>Destination:</strong> {selectedLocation.address}
                                </Typography>
                                <Typography>
                                    <strong>Trajet:</strong> {trajet?.name}
                                </Typography>
                                <Typography>
                                    <strong>Heure de départ:</strong> {trajet?.departureTime}
                                </Typography>
                                <Typography>
                                    <strong>Prix:</strong> {trajet?.price}€
                                </Typography>
                            </CardContent>
                        </Card>

                        <Button
                            fullWidth
                            variant="contained"
                            onClick={handleConfirmReservation}
                            disabled={!trajet || isLoading}
                            startIcon={isLoading ? <CircularProgress size={24} /> : <CheckCircle />}
                        >
                            {isLoading ? "Traitement..." : "Confirmer la réservation"}
                        </Button>
                    </Box>
                );

            default:
                return null;
        }
    };

    return (
        <Box sx={{ backgroundColor: "#f5f9ff", minHeight: "100vh" }}>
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
                            Reservations
                        </Box>
                    </Typography>

                    <Stack direction="row" spacing={2} alignItems="center">
                        <Chip
                            icon={<DirectionsCar />}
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
                                {username} {name}
                            </Typography>
                            <IconButton edge="end" color="inherit" onClick={handleMenu}>
                                <Avatar src={profilePhoto || ''} sx={{ width: 32, height: 32 }} />
                            </IconButton>
                        </Box>
                    </Stack>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg">
                <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 3 }}>
                    <Typography variant="h4" gutterBottom sx={{ textAlign: "center" }}>
                        Réserver votre trajet
                    </Typography>

                    <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
                        {steps.map((label) => (
                            <Step key={label}><StepLabel>{label}</StepLabel></Step>
                        ))}
                    </Stepper>

                    <LoadScript
                        googleMapsApiKey={apiKey}
                        libraries={["places"]}
                        onLoad={() => setScriptLoaded(true)}
                        onError={() => setScriptError(true)}
                    >
                        {scriptLoaded ? (
                            <Grid container spacing={3}>
                                <Grid item xs={12} md={6}>{renderStepContent(activeStep)}</Grid>
                                <Grid item xs={12} md={6}>
                                    <Box sx={{ height: "400px", borderRadius: "12px", overflow: "hidden" }}>
                                        <GoogleMap
                                            mapContainerStyle={{ height: "100%", width: "100%" }}
                                            center={selectedLocation}
                                            zoom={selectedLocation.lat === 34 ? 6 : 12}
                                        >
                                            {selectedLocation.lat !== 34 && (
                                                <Marker position={selectedLocation} />
                                            )}
                                        </GoogleMap>
                                    </Box>
                                </Grid>
                            </Grid>
                        ) : scriptError ? (
                            <Box sx={{ textAlign: "center", p: 4 }}>
                                <Typography color="error">Erreur de chargement de Google Maps</Typography>
                            </Box>
                        ) : (
                            <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
                                <CircularProgress />
                                <Typography sx={{ ml: 2 }}>Chargement en cours...</Typography>
                            </Box>
                        )}
                    </LoadScript>
                </Paper>
            </Container>
        </Box>
    );
}
