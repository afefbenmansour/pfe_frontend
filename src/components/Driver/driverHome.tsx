
import React, {useEffect, useState} from 'react';
import {
    Box,
    AppBar,
    Toolbar,
    IconButton,
    Badge,
    Typography,
    Menu,
    MenuItem,
    ListItemText,
    Divider,
    Avatar,
    Chip,
    Stack,
    CircularProgress,
    Select,
    MenuItem as MUI_MenuItem,
    FormControl,
    InputLabel,
    SelectChangeEvent,
    Button,
    Dialog,
    DialogTitle,
    DialogContent, TextField, DialogActions
} from '@mui/material';
import {
    Notifications, DirectionsCar, Phone, Person, Edit, Delete, Edit as EditIcon
} from '@mui/icons-material';
import {AvailableVehiclePlaceProvider} from './PlacesContext';
import { useAuth } from "../../context/AuthContext";
import {
    Client,
    notification, notificationAccept,
    Route,
    updateRoute, updateVehicleDestination,
    useAccept, useAcceptClient,
    useDrivers,
    useNotifications,
    useRefuse, useRefuseClient,
    useRoutes,
    useVehicles
} from '../../api';
import {useNavigate} from "react-router-dom";
import PlacesManagementTable from "./PlacesManagementTable";
import {SubmitHandler, useForm} from "react-hook-form";
import {useMutation, useQueryClient} from "@tanstack/react-query";

interface Driver {
    username: string;
    vehicleNumber: number;
    phone: string;
    routeId: number;
    profilePhoto?: string;
}

type FormData = {
    departure: string;
    destination: string;
    price: number;
};

const DriverHome = () => {
    const { data: notificationsData = [] } = useNotifications();
    const [notifications, setNotifications] = useState(notificationsData);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const openMenu = Boolean(anchorEl);
    const [notifAnchorEl, setNotifAnchorEl] = useState<null | HTMLElement>(null);
    const openNotifMenu = Boolean(notifAnchorEl);

    const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleNotifMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => setNotifAnchorEl(event.currentTarget);
    const handleNotifMenuClose = () => setNotifAnchorEl(null);


    const { mutate: refuseNotification } = useRefuse();
    const { mutate: acceptNotification } = useAccept();

    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

    const [acceptingIds, setAcceptingIds] = useState<number[]>([]);
    const [refusingIds, setRefusingIds] = useState<number[]>([]);
    const [selectedClient, setSelectedClient] = useState<Client | null>(null);





    // const handleEditClick = () => {
    //     // setSelectedRoute(destination);
    //     setCurrentDestination(vehicle?.location || "");
    //     setOpenDestinationDialog(true);
    // };




    const sendNotificationToDriver = async (driver: Driver) => {
        try {
            await notification(driver.routeId, "Votre réservation a été confirmée.");

        } catch (err) {
            console.error("Error sending notification", err);
        }
    };


    const handleAcceptNotification = async (id: number, clientId: number) => {
        setAcceptingIds((prev) => [...prev, id]);
        // setSelectedClient(client);
        try {

            // await acceptNotification(id);

            await notificationAccept(id, "Le conducteur a accepté votre réservation!");


            setNotifications(prev => prev.filter(notif => notif.id !== id));


        } catch (err) {
            console.error("Erreur:", err);
            alert("Erreur lors du traitement de la réservation");
        } finally {
            setAcceptingIds((prev) => prev.filter((item) => item !== id));
        }
    };

    const handleRefuseNotification = async (id: number, clientId: number) => {
        setRefusingIds((prev) => [...prev, id]);
        try {

            await refuseNotification(id);


            setNotifications(prev => prev.filter(notif => notif.id !== id));


        } catch (err) {
            console.error("Erreur:", err);
            alert("Erreur lors du traitement de la réservation");
        } finally {
            setRefusingIds((prev) => prev.filter((item) => item !== id));
        }
    };

    useEffect(() => {
        setNotifications(notificationsData);
    }, [notificationsData]);


    const { currentUser: driver, loading, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const { data: routes, isLoading: loadingRoutes } = useRoutes();
    const {data: drivers = []} = useDrivers();
    const queryClient = useQueryClient();

    const updateMutation = useMutation({
        mutationFn: (updatedRoute: Route) =>
            updateRoute(
                updatedRoute.id!,
                updatedRoute.departure,
                updatedRoute.destination,
                updatedRoute.price
            ),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['routes'] });
            queryClient.invalidateQueries({ queryKey: ['drivers'] });
            setOpenDialog(false);
            alert("Route mise à jour avec succès!");
        },
        onError: (error) => {
            alert(`Erreur lors de la mise à jour: ${error.message}`);
        }
    });

    const [selectedRoute, setSelectedRoute] = useState<number | string>(0);
    const { data: vehicles = [] } = useVehicles();
    const [openDialog, setOpenDialog] = useState(false);
    const [currentRoute, setCurrentRoute] = useState<Route>({ id: 0, departure: '', destination: '', price: 0 });
    const [isEditing, setIsEditing] = useState(false);



    useEffect(() => {
        if (!loading && (!isAuthenticated || driver?.role !== 'driver')) {
            navigate('/driver/auth/signIn');
        }
    }, [isAuthenticated, driver, loading, navigate]);

    // const handleEditClick = (route: Route) => {
    //     setCurrentRoute(route);
    //     setIsEditing(true);
    //     setOpenDialog(true);
    //     reset({
    //         departure: route.departure,
    //         destination: route.destination,
    //         price: route.price,
    //     });
    // };
    const driverData = drivers.find(d => d.id === driver?.id);
    const vehicleNumber = driverData?.vehicle.vehicleNumber || "Non défini";
    const vehicle = vehicles.find(v => v.id === driverData?.vehicle.id);
    const vehicleId = driverData?.vehicle.id || 0;
    const numbrPlaces = driverData?.vehicle.numbrPlaces || "Non défini";
    const [currentDestination, setCurrentDestination] = useState(vehicle?.location || "");
    const handleEditClick = () => {
        setCurrentDestination(vehicle?.location || "");
        setIsEditing(true);
        setOpenDialog(true);
    };
    // const onSubmit: SubmitHandler<FormData> = async (data) => {
    //     try {
    //         if (isEditing && currentRoute.id) {
    //             await updateMutation.mutateAsync({
    //                 id: currentRoute.id,
    //                 departure: data.departure,
    //                 destination: data.destination,
    //                 price: Number(data.price)
    //             });
    //             // Mettre à jour l'affichage local après la modification
    //             setCurrentDestination(data.destination);
    //         }
    //     } catch (err) {
    //         console.error("Erreur lors de la soumission :", err);
    //     }
    // };
    const onSubmit: SubmitHandler<FormData> = async (data) => {
        try {
            if (isEditing) {

                setCurrentDestination(data.destination);

                await updateVehicleDestination(vehicleId, data.destination);



                setOpenDialog(false);
                alert("Destination mise à jour avec succès!");
            }
        } catch (err) {
            console.error("Erreur lors de la soumission :", err);
            alert("Erreur lors de la mise à jour de la destination");
        }
    };
    // const onSubmit: SubmitHandler<FormData> = async (data) => {
    //     try {
    //         if (isEditing && currentRoute.id) {
    //             await updateMutation.mutateAsync({
    //                 id: currentRoute.id,
    //                 departure: data.departure,
    //                 destination: data.destination,
    //                 price: Number(data.price)
    //             });
    //         }
    //     } catch (err) {
    //         console.error("Erreur lors de la soumission :", err);
    //     }
    // };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" mt={5}>
                <CircularProgress />
            </Box>
        );
    }
    if (!driver) {
        return <div>Non connecté. Redirection...</div>;
    }

    const {
        username = driver?.username || "Nom non défini",
        phone = driver?.phone || "Non renseigné",
        availablePlaces = driver?.availablePlaces || 0,
        profilePhoto = driver?.profilePhoto || ""
    } = driver || {};

    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        navigate('/driver/auth/SignIn');
    };

    const handleRouteChange = (event: SelectChangeEvent<string | number>) => {
        setSelectedRoute(event.target.value);
    };


    return (
        <AvailableVehiclePlaceProvider vehicleId={vehicleId}>
            <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                minHeight: '100vh',
                backgroundColor: '#f8f9fa'
            }}>
                {/* AppBar */}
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
                                color="default"
                                size="small"
                                sx={{
                                    color: 'white',
                                    backgroundColor: 'rgba(255,255,255,0.2)',
                                    display: { xs: 'none', md: 'flex' }
                                }}
                            />
                            <IconButton color="inherit" onClick={handleNotifMenuOpen}>
                                <Badge badgeContent={notifications.length} color="error">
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
                                {notifications.length > 0 ? (
                                    notifications.map((notif) => {
                                        const isAccepting = acceptingIds.includes(notif.id);
                                        const isRefusing = refusingIds.includes(notif.id);
                                        const isProcessing = isAccepting || isRefusing;
                                        const isCancelled = notif.message.includes("annulée") ||
                                            notif.message.includes("annulé") ||
                                            notif.message.includes("refusée");

                                        return (
                                            <MenuItem
                                                key={notif.id}
                                                sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
                                            >
                                                <ListItemText
                                                    primary={notif.message}
                                                    secondary={new Date(notif.date).toLocaleString()}
                                                />
                                                {!isCancelled ? (
                                                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                                                        <Button
                                                            variant="contained"
                                                            color="success"
                                                            size="small"
                                                            disabled={isProcessing}
                                                            onClick={() => handleAcceptNotification(notif.id, notif.clientId)}
                                                            sx={{
                                                                opacity: isProcessing ? 0.6 : 1,
                                                                pointerEvents: isProcessing ? 'none' : 'auto',
                                                                minWidth: 100,
                                                                justifyContent: 'center',
                                                            }}
                                                            startIcon={isAccepting && <CircularProgress size={16} color="inherit" />}
                                                        >
                                                            {isAccepting ? 'En cours...' : 'Accepter'}
                                                        </Button>
                                                        <Button
                                                            variant="outlined"
                                                            color="error"
                                                            size="small"
                                                            disabled={isProcessing}
                                                            onClick={() => handleRefuseNotification(notif.id, notif.clientId)}
                                                            sx={{
                                                                opacity: isProcessing ? 0.6 : 1,
                                                                pointerEvents: isProcessing ? 'none' : 'auto',
                                                                minWidth: 100,
                                                                justifyContent: 'center',
                                                            }}
                                                            startIcon={isRefusing && <CircularProgress size={16} color="inherit" />}
                                                        >
                                                            {isRefusing ? 'En cours...' : 'Refuser'}
                                                        </Button>
                                                    </Stack>
                                                ) : (
                                                    <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                                                        Réservation annulée
                                                    </Typography>
                                                )}
                                            </MenuItem>
                                        );
                                    })
                                ) : (
                                    <MenuItem disabled>Aucune notification</MenuItem>
                                )}
                            </Menu>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Typography variant="body1" color="inherit" sx={{
                                    fontWeight: 'medium',
                                    display: { xs: 'none', sm: 'block' },
                                    textTransform: 'capitalize'
                                }}>
                                    {username}
                                </Typography>
                                <IconButton edge="end" color="inherit" onClick={handleMenu}>
                                    <Avatar src={profilePhoto || ''} sx={{ width: 32, height: 32 }} />
                                </IconButton>
                            </Box>
                        </Stack>
                    </Toolbar>
                </AppBar>


                {/* Menu Profil */}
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
                        <Avatar src={profilePhoto || ''} sx={{
                            width: 80,
                            height: 80,
                            margin: '0 auto 10px'
                        }} />
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                            {username}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Conducteur Professionnel
                        </Typography>
                    </Box>
                    <Divider sx={{ my: 1 }} />
                    <MenuItem sx={{ py: 1.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <DirectionsCar color="primary" sx={{ mr: 2 }} />
                            <ListItemText primary="Véhicule" secondary={driver.vehicleId}  />
                        </Box>
                        <Chip label={`${availablePlaces} places`} size="small" color="primary" variant="outlined" />
                    </MenuItem>
                    <MenuItem sx={{ py: 1.5 }}>
                        <Phone color="primary" sx={{ mr: 2 }} />
                        <ListItemText primary="Téléphone" secondary={phone}  />
                    </MenuItem>
                    <Divider sx={{ my: 1 }} />
                    <MenuItem onClick={handleClose} sx={{ py: 1.5, color: 'error.main' }}>
                        Déconnexion
                    </MenuItem>
                </Menu>

                {/* Contenu principal */}
                <Box sx={{ flexGrow: 1, p: { xs: 2, md: 3 }, maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                    {/* Informations du Conducteur */}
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
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{username}</Typography>
                            </Box>
                            <Box sx={{ p: 2, backgroundColor: '#f5f7fa', borderRadius: 2 }}>
                                <Typography variant="subtitle2">Véhicule</Typography>
                                <Typography variant="h6">{vehicleNumber}</Typography>
                            </Box>
                            <Box sx={{ p: 2, backgroundColor: '#f5f7fa', borderRadius: 2 }}>
                                <Typography variant="subtitle2" color="text.secondary">Destination</Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Typography variant="subtitle2" color="text.secondary">
                                        {currentDestination || (vehicle ? `${vehicle.location}` : '--')}
                                    </Typography>
                                    <IconButton color="secondary" onClick={() => handleEditClick()}>
                                        <EditIcon />
                                    </IconButton>
                                </Box>
                            </Box>
                            {/*<Box sx={{ p: 2, backgroundColor: '#f5f7fa', borderRadius: 2 }}>*/}
                            {/*    <Typography variant="subtitle2" color="text.secondary">Destination</Typography>*/}
                            {/*    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>*/}
                            {/*        <Typography variant="subtitle2" color="text.secondary">*/}
                            {/*            {vehicle ? `${vehicle.location}` : '--'}*/}
                            {/*        </Typography>*/}
                            {/*        <IconButton color="secondary" onClick={() => handleEditClick()}>*/}
                            {/*            <EditIcon />*/}
                            {/*        </IconButton>*/}
                            {/*    </Box>*/}
                            {/*</Box>*/}
                            {/*<Box sx={{ p: 2, backgroundColor: '#f5f7fa', borderRadius: 2 }}>*/}
                            {/*    <Typography variant="subtitle2" color="text.secondary">Destination</Typography>*/}
                            {/*    <Typography variant="subtitle2" color="text.secondary">{vehicle ? `${vehicle.location}` : '--'}</Typography>*/}
                            {/*</Box>*/}
                            <Box sx={{ p: 2, backgroundColor: '#f5f7fa', borderRadius: 2 }}>
                                <Typography variant="subtitle2" color="text.secondary">Places disponibles</Typography>
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{numbrPlaces} places</Typography>
                            </Box>
                        </Box>
                    </Box>

                    {/* Gestion des Places */}
                    <Typography variant="h5" gutterBottom sx={{
                        mb: 3,
                        fontWeight: 'bold',
                        color: 'text.primary'
                    }}>
                        Gestion des reservations
                    </Typography>

                    <Box sx={{
                        backgroundColor: 'background.paper',
                        borderRadius: 3,
                        boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
                        overflow: 'hidden'
                    }}>
                        <PlacesManagementTable driverId={driver.id}/>
                    </Box>
                </Box>
            </Box>



            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <DialogTitle>Modifier la Destination</DialogTitle>
                    <DialogContent>
                        <Stack spacing={3} sx={{ mt: 2 }}>
                            <TextField
                                {...register("destination", {
                                    required: "Ce champ est requis"
                                })}
                                value={currentDestination}
                                onChange={(e) => setCurrentDestination(e.target.value)} // Mettez à jour l'état lors du changement
                                label="Destination"
                                variant="outlined"
                                fullWidth
                                error={!!errors.destination}
                                helperText={errors.destination?.message}
                            />
                            {/*<TextField*/}
                            {/*    {...register("destination", {*/}
                            {/*        required: "Ce champ est requis"*/}
                            {/*    })}*/}
                            {/*    defaultValue={currentDestination}*/}
                            {/*    label="Destination"*/}
                            {/*    variant="outlined"*/}
                            {/*    fullWidth*/}
                            {/*    error={!!errors.destination}*/}
                            {/*    helperText={errors.destination?.message}*/}
                            {/*/>*/}
                        </Stack>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setOpenDialog(false)}>Annuler</Button>
                        <Button type="submit" variant="contained">
                            Enregistrer
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>




        </AvailableVehiclePlaceProvider>
    );
};

export default DriverHome;