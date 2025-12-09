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
    CircularProgress,
    Stack,
    Chip,
    Badge,
    Avatar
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

    DirectionsCar,

} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useNotifications, useRoutes } from "../../api";

const apiKey = "AIzaSyDnB5FuiHs6YAlsDx_o0drlGXLjfTmCThY";

interface Route {
    id: string;
    name: string;
    destination: string;
    trajets: Trajet[];
}

interface Trajet {
    id: number;
    departure: string;
    destination: string;
    price: number;
}

export default function Reservation() {
    const [scriptLoaded, setScriptLoaded] = useState(false);
    const [scriptError, setScriptError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [activeStep, setActiveStep] = useState(0);
    const steps = ['Choisir destination', 'Sélectionner trajet', 'Confirmer réservation'];
    const { data: notifications = [] } = useNotifications();

    const [selectedLocation, setSelectedLocation] = useState({
        lat: 34,
        lng: 9,
        address: ""
    });

    const [selectedRouteId, setSelectedRouteId] = useState("");
    const [selectedTrajet, setSelectedTrajet] = useState<Trajet | null>(null);
    const [availableRoutes, setAvailableRoutes] = useState<Route[]>([]);
    const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
    const { data: routes = [] } = useRoutes();

    // Données de test
    const allRoutes: Route[] = [
        {
            id: "1",
            name: "GP1",
            destination: "Gabès",
            trajets: [
                {  id: 1,
                    departure: "Gabès",
                    destination: "Tunis a Kairouan",
                    price: 32.450 },
                {  id: 2,
                    departure: "Gabès",
                    destination: "Sfax a Skhira",
                    price: 12.250 },
                {  id: 3,
                    departure: "Gabès",
                    destination: "Sousse a Kairouan",
                    price: 22.300 },
            ]
        },
        {
            id: "2",
            name: "Autoroute",
            destination: "Gabès",
            trajets: [
                {  id: 1,
                    departure: "Gabès",
                    destination: "Tunis",
                    price: 32.450 },
                {  id: 2,
                    departure: "Gabès",
                    destination: "Sfax",
                    price: 12.250 },
                {  id: 3,
                    departure: "Gabès",
                    destination: "Sousse",
                    price: 22.300 },
                {  id: 4,
                    departure: "Gabès",
                    destination: "kairouan",
                    price: 17.450 },
                {  id: 5,
                    departure: "Gabès",
                    destination: "Tatouine",
                    price: 11.300 },
                {  id: 6,
                    departure: "Gabès",
                    destination: "Mednine",
                    price: 7.050 },
                {  id: 7,
                    departure: "Gabès",
                    destination: "Zarzis",
                    price: 12.700 },
                {  id: 8,
                    departure: "Gabès",
                    destination: "BenGerden",
                    price: 13.550 },
                {  id: 9,
                    departure: "Gabès",
                    destination: "Kebili",
                    price: 10.650 },
                {  id: 10,
                    departure: "Gabès",
                    destination: "Douz",
                    price: 13.350 },
                {  id: 11,
                    departure: "Gabès",
                    destination: "Gafsa",
                    price: 13.350 },
                {  id: 12,
                    departure: "Gabès",
                    destination: "SidiBouzid",
                    price: 15.100 },
                {  id: 13,
                    departure: "Gabès",
                    destination: "Tozeur",
                    price: 17.600 },
                {  id: 14,
                    departure: "Gabès",
                    destination: "Gasserine",
                    price: 20.650 },
                {  id: 15,
                    departure: "Gabès",
                    destination: "Djerba",
                    price: 14.550 },
                {  id: 16,
                    departure: "Gabès",
                    destination: "Skhira",
                    price: 4.650 },
            ]
        },
    ];
    // const allRoutes: Route[] = [
    //     {
    //         id: "1",
    //         name: "Autoroute",
    //         destination: "Gabès",
    //         trajets: [
    //             {
    //                 id: 1,
    //                 departure: "Gabès",
    //                 destination: "Tunis",
    //                 price: 35
    //             },
    //             {
    //                 id: 2,
    //                 departure: "Gabès",
    //                 destination: "Djerba",
    //                 price: 14
    //             }
    //         ]
    //     },
    //
    // ];

    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const { currentUser: client, logout } = useAuth();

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
            setSelectedRouteId("");
            setSelectedTrajet(null);
            setIsLoading(false);
        }, 1000);
    };

    const handleRouteChange = (e: any) => {
        const routeId = e.target.value;
        setSelectedRouteId(routeId);
        setSelectedTrajet(null);
    };

    const handleTrajetChange = (e: any) => {
        const trajetId = e.target.value;
        const selectedRoute = availableRoutes.find(r => r.id === selectedRouteId);
        if (selectedRoute) {
            const trajet = selectedRoute.trajets.find(t => t.id === trajetId);
            setSelectedTrajet(trajet || null);
            setActiveStep(2);
        }
    };

    const handleConfirmReservation = () => {
        if (selectedLocation && selectedRouteId && selectedTrajet) {
            setIsLoading(true);
            setTimeout(() => {
                navigate("/availability", {
                    state: {
                        location: selectedLocation,
                        route: availableRoutes.find(r => r.id === selectedRouteId),
                        trajet: selectedTrajet
                    }
                });
                setIsLoading(false);
            }, 1500);
        }
    };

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
                            Donner localisation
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
                            value={selectedRouteId}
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

                        {selectedRouteId && (
                            <Select
                                fullWidth
                                value={selectedTrajet?.id || ""}
                                onChange={handleTrajetChange}
                                displayEmpty
                                variant="outlined"
                                disabled={isLoading}
                                startAdornment={
                                    <InputAdornment position="start">
                                        <DirectionsBus color="primary" />
                                    </InputAdornment>
                                }
                            >
                                <MenuItem value="" disabled>
                                    Choisissez un trajet
                                </MenuItem>
                                {availableRoutes
                                    .find(r => r.id === selectedRouteId)
                                    ?.trajets.map((trajet) => (
                                        <MenuItem
                                            key={trajet.id}
                                            value={trajet.id}
                                        >
                                            {trajet.departure} → {trajet.destination}
                                            (Tarif : {trajet.price}DT)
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
                                    <strong>Départ:</strong> {selectedTrajet?.departure}
                                </Typography>
                                <Typography>
                                    <strong>Arrivée:</strong> {selectedTrajet?.destination}
                                </Typography>
                                <Typography>
                                    <strong>Prix:</strong> {selectedTrajet?.price} DT
                                </Typography>
                            </CardContent>
                        </Card>

                        <Button
                            fullWidth
                            variant="contained"
                            onClick={handleConfirmReservation}
                            disabled={!selectedTrajet || isLoading}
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
                        {/*<IconButton color="inherit">*/}
                        {/*    <Badge badgeContent={notifications.length} color="error">*/}
                        {/*        <Notifications />*/}
                        {/*    </Badge>*/}
                        {/*</IconButton>*/}

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body1" color="inherit" sx={{
                                fontWeight: 'medium',
                                display: { xs: 'none', sm: 'block' },
                                textTransform: 'capitalize'
                            }}>
                                {client?.username || "Utilisateur"}
                            </Typography>
                            <IconButton edge="end" color="inherit" onClick={handleMenu}>
                                <Avatar src={client?.profilePhoto || ''} sx={{ width: 32, height: 32 }} />
                            </IconButton>
                            <Menu
                                anchorEl={anchorEl}
                                open={Boolean(anchorEl)}
                                onClose={handleClose}
                                anchorOrigin={{
                                    vertical: 'bottom',
                                    horizontal: 'right',
                                }}
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                            >
                                <MenuItem
                                    onClick={() => {
                                        handleClose();
                                        logout();
                                        navigate("/client/auth/SignIn");
                                    }}
                                >
                                    Déconnexion
                                </MenuItem>
                            </Menu>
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
                                <Grid item xs={12} md={6}>
                                    {renderStepContent(activeStep)}
                                </Grid>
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