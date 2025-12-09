// import { useState } from "react";
// import {
//     Container,
//     Typography,
//     CircularProgress,
//     Button,
//     Box,
//     Avatar,
//     Chip,
//     Dialog,
//     DialogTitle,
//     DialogContent,
//     DialogContentText,
//     DialogActions,
//     useTheme,
//     ThemeProvider,
//     createTheme,
//     List,
//     ListItem,
//     ListItemIcon,
//     ListItemText,
//     Divider
// } from "@mui/material";
//
// import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
// import PhoneIcon from '@mui/icons-material/Phone';
// import RouteIcon from '@mui/icons-material/Route';
// import LocationOnIcon from '@mui/icons-material/LocationOn';
// import ScheduleIcon from '@mui/icons-material/Schedule';
// import EventIcon from '@mui/icons-material/Event';
// import PaymentIcon from '@mui/icons-material/Payment';
//
// import { useNavigate, useParams } from "react-router-dom";
// import { cancelReservation, useReservations } from "../../api";
//
// const theme = createTheme({
//     palette: {
//         primary: { main: '#1976d2' },
//         secondary: { main: '#dc004e' },
//         background: { default: '#f5f5f5' }
//     },
//     typography: {
//         h4: { fontWeight: 600, color: '#2c3e50' },
//         body1: { color: '#34495e' }
//     }
// });
//
// export default function Consulte({ clientId }: { clientId: number }) {
//     const [openCancelDialog, setOpenCancelDialog] = useState(false);
//     const [selectedReservationId, setSelectedReservationId] = useState<number | null>(null);
//
//     const navigate = useNavigate();
//     const { reservationId } = useParams();
//     const { data: reservations = [], isLoading, error } = useReservations();
//
//     // Filtrer les réservations du client et trouver celle correspondant à l'ID dans l'URL
//     const clientReservations = reservations.filter(res => res.client?.id === clientId);
//     const reservation = clientReservations.find(res => res.id === Number(reservationId));
//
//     const handleCancelReservation = (reservationId: number) => {
//         setSelectedReservationId(reservationId);
//         setOpenCancelDialog(true);
//     };
//
//     const handleConfirmCancel = async () => {
//         try {
//             if (selectedReservationId) {
//                 await cancelReservation(selectedReservationId);
//                 setOpenCancelDialog(false);
//                 navigate('/availability');
//             }
//         } catch (err) {
//             console.error("Erreur lors de l'annulation", err);
//         }
//     };
//
//     if (isLoading) {
//         return (
//             <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
//                 <CircularProgress size={60} />
//             </Box>
//         );
//     }
//
//     if (error) {
//         return (
//             <Box sx={{ backgroundColor: 'error.light', p: 2, borderRadius: 1, textAlign: 'center' }}>
//                 <Typography variant="body1" color="error.dark">{error.message}</Typography>
//                 <Button variant="contained" color="primary" onClick={() => window.location.reload()} sx={{ mt: 2 }}>Réessayer</Button>
//             </Box>
//         );
//     }
//
//     if (!reservation) {
//         return (
//             <Box sx={{ backgroundColor: 'error.light', p: 2, borderRadius: 1, textAlign: 'center' }}>
//                 <Typography variant="body1" color="error.dark">Aucune réservation trouvée</Typography>
//                 <Button variant="contained" color="primary" onClick={() => navigate('/availability')} sx={{ mt: 2 }}>Retour</Button>
//             </Box>
//         );
//     }
//
//     return (
//         <ThemeProvider theme={theme}>
//             <Box sx={{ flexGrow: 1, minHeight: '100vh', backgroundColor: theme.palette.background.default }}>
//                 <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
//                     <Box
//                         component="section"
//                         sx={{
//                             backgroundColor: 'white',
//                             borderRadius: 2,
//                             overflow: 'hidden',
//                             boxShadow: 3,
//                             mb: 4
//                         }}
//                     >
//                         <Box sx={{ backgroundColor: theme.palette.primary.main, p: 3, color: 'white', textAlign: 'center' }}>
//                             <Typography variant="h5" gutterBottom>Réservation #{reservation.id}</Typography>
//                             <Chip
//                                 label={reservation.status.toUpperCase()}
//                                 // color={reservation.status === "confirmée" ? "success" : "warning"}
//                                 sx={{ color: 'white', fontWeight: 'bold', fontSize: '0.9rem' }}
//                             />
//                         </Box>
//
//                         <Box sx={{ p: 3 }}>
//                             {/* Conducteur & Véhicule */}
//                             <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: theme.palette.primary.main }}>
//                                 <DirectionsCarIcon sx={{ mr: 1 }} /> Conducteur et véhicule
//                             </Typography>
//                             <List>
//                                 <ListItem>
//                                     <ListItemIcon>
//                                         <Avatar sx={{ bgcolor: 'secondary.main' }}>
//                                             {reservation.driver.username.charAt(0)}
//                                         </Avatar>
//                                     </ListItemIcon>
//                                     <ListItemText primary={`${reservation.driver.username} `} secondary="Conducteur" />
//                                 </ListItem>
//                                 <ListItem>
//                                     <ListItemIcon><PhoneIcon color="primary" /></ListItemIcon>
//                                     <ListItemText primary={reservation.client.username} secondary="Contact" />
//                                 </ListItem>
//                                 <ListItem>
//                                     <ListItemIcon><DirectionsCarIcon color="primary" /></ListItemIcon>
//                                     {/*<ListItemText primary={`${reservation.vehicle.model} (${reservation.vehicle.color})`} secondary={`Immatriculation : ${reservation.vehicle.licensePlate}`} />*/}
//                                 </ListItem>
//                             </List>
//
//                             <Divider sx={{ my: 2 }} />
//
//                             {/* Trajet */}
//                             <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: theme.palette.primary.main }}>
//                                 <RouteIcon sx={{ mr: 1 }} /> Trajet
//                             </Typography>
//                             <List>
//                                 <ListItem>
//                                     <ListItemIcon><LocationOnIcon color="primary" /></ListItemIcon>
//                                     {/*<ListItemText primary={reservation.route.departure} secondary="Point de départ" />*/}
//                                 </ListItem>
//                                 <ListItem>
//                                     <ListItemIcon><LocationOnIcon color="primary" /></ListItemIcon>
//                                     {/*<ListItemText primary={reservation.route.destination} secondary="Destination" />*/}
//                                 </ListItem>
//                                 <ListItem>
//                                     <ListItemIcon><EventIcon color="primary" /></ListItemIcon>
//                                     {/*<ListItemText primary={new Date(reservation.route.date).toLocaleDateString('fr-FR')} secondary="Date du trajet" />*/}
//                                 </ListItem>
//                                 <ListItem>
//                                     <ListItemIcon><ScheduleIcon color="primary" /></ListItemIcon>
//                                     {/*<ListItemText primary={`${reservation.route.departureTime} - ${reservation.route.arrivalTime}`} secondary="Heures de départ et d'arrivée" />*/}
//                                 </ListItem>
//                             </List>
//
//                             <Divider sx={{ my: 2 }} />
//
//                             {/* Paiement */}
//                             <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: theme.palette.primary.main }}>
//                                 <PaymentIcon sx={{ mr: 1 }} /> Paiement
//                             </Typography>
//                             <List>
//                                 <ListItem>
//                                     <ListItemText primary={`${reservation.price} €`} secondary="Prix total" sx={{ textAlign: 'right' }} />
//                                 </ListItem>
//                                 <ListItem>
//                                     {/*<ListItemText primary={`${reservation.seatsReserved} place(s)`} secondary="Nombre de places réservées" sx={{ textAlign: 'right' }} />*/}
//                                 </ListItem>
//                             </List>
//
//                             <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, gap: 2 }}>
//                                 <Button variant="outlined" color="primary" onClick={() => navigate('/availability')}>Retour</Button>
//                                 <Button
//                                     variant="contained"
//                                     color="error"
//                                     onClick={() => handleCancelReservation(reservation.id)}
//                                 >
//                                     Annuler la réservation
//                                 </Button>
//                             </Box>
//                         </Box>
//                     </Box>
//                 </Container>
//
//                 {/* Dialog d'annulation */}
//                 <Dialog open={openCancelDialog} onClose={() => setOpenCancelDialog(false)} maxWidth="sm" fullWidth>
//                     <DialogTitle sx={{ backgroundColor: theme.palette.error.main, color: 'white' }}>Annuler la réservation</DialogTitle>
//                     <DialogContent sx={{ pt: 3 }}>
//                         <DialogContentText>Êtes-vous sûr de vouloir annuler cette réservation ?</DialogContentText>
//                         {reservation && (
//                             <Box sx={{ mt: 2, p: 2, backgroundColor: 'grey.50', borderRadius: 1 }}>
//                                 <Typography variant="body2"><strong>Conducteur:</strong> {reservation.driver.username}</Typography>
//                                 {/*<Typography variant="body2"><strong>Trajet:</strong> {reservation.route.departure} → {reservation.route.destination}</Typography>*/}
//                                 {/*<Typography variant="body2"><strong>Date:</strong> {new Date(reservation.route.date).toLocaleDateString('fr-FR')} à {reservation.route.departureTime}</Typography>*/}
//                             </Box>
//                         )}
//                         <DialogContentText sx={{ mt: 2 }}>Cette action est irréversible.</DialogContentText>
//                     </DialogContent>
//                     <DialogActions sx={{ p: 2 }}>
//                         <Button onClick={() => setOpenCancelDialog(false)} color="primary" variant="outlined">Non, garder</Button>
//                         <Button onClick={handleConfirmCancel} color="error" variant="contained" autoFocus>Oui, annuler</Button>
//                     </DialogActions>
//                 </Dialog>
//             </Box>
//         </ThemeProvider>
//     );
// }







import {updateSeats, useClients, useDeleteDriver, useDeleteReservation, useReservations} from "../../api";
import {AuthProvider, useAuth} from "../../context/AuthContext";

import {format} from "date-fns";
import {
    Button,
    Chip,
    Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle,
    Paper, Snackbar,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography
} from "@mui/material";
import {useState} from "react";


export default function Consulter({ clientId }: { clientId: number }) {
    console.log("vehicleId depuis URL =", clientId);

    console.log("vehicleId frontend =", clientId);
    const { data: clients = [] } = useClients();
    const { currentUser: driver } = useAuth();
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [reservationToDelete, setReservationToDelete] = useState<number | null>(null);

    const { data: reservations = [], isLoading, error } = useReservations();



    //
    // const filteredReservations = reservations.filter(
    //     reservation => reservation.driver?.id === clientId
    // );
    const filteredReservations = reservations.filter(
        reservation => reservation.client?.id === clientId
    );





    const handleOpenDeleteDialog = (reservationId: number) => {
        setReservationToDelete(reservationId);
        setOpenDeleteDialog(true);
    };

    const handleCloseDeleteDialog = () => {
        setOpenDeleteDialog(false);
        setReservationToDelete(null);
    };


    const { mutate: deleteReservation } = useDeleteReservation();
    // const handleDeleteReservation = async () => {
    //     if (reservationToDelete) {
    //         try {
    //             await deleteReservation(reservationToDelete);
    //             // refetch(); // Rafraîchir la liste des réservations
    //             handleCloseDeleteDialog();
    //         } catch (err) {
    //             console.error("Erreur lors de la suppression de la réservation", err);
    //         }
    //     }
    // };
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    // const handleDeleteReservation = async () => {
    //     if (reservationToDelete) {
    //         try {
    //             await deleteReservation(reservationToDelete);
    //             // await refetch(); // Rafraîchir la liste des réservations
    //             // Si vous avez un hook pour les véhicules, rafraîchissez-le aussi
    //             // Par exemple: refetchVehicles();
    //             handleCloseDeleteDialog();
    //
    //             // Optionnel: Afficher un message de succès
    //             setSnackbarMessage('Réservation annulée avec succès');
    //             setSnackbarOpen(true);
    //         } catch (err) {
    //             console.error("Erreur lors de la suppression de la réservation", err);
    //             setSnackbarMessage('Erreur lors de l\'annulation de la réservation');
    //             setSnackbarOpen(true);
    //         }
    //     }
    // };
    const handleDeleteReservation = async () => {
        if (reservationToDelete) {
            try {
                // 1. Trouver la réservation avant suppression pour obtenir les infos du driver
                const reservation = reservations.find(r => r.id === reservationToDelete);

                // 2. Supprimer la réservation
                await deleteReservation(reservationToDelete);

                // 3. Envoyer la notification au driver
                if (reservation?.driver) {
                    const client = clients.find(c => c.id === reservation.client?.id);
                    // Ici vous pouvez utiliser votre système de notification
                    // Par exemple, appel API à votre backend qui gère les notifications
                    try {
                        await fetch('http://localhost:3000/notifications', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                userId: reservation.driver.id,
                                message: `La réservation de ${client?.username} a été annulée`,
                                type: 'RESERVATION_ANNULEE'
                            }),
                        });
                    } catch (notificationError) {
                        console.error("Erreur lors de l'envoi de la notification", notificationError);
                    }
                }

                // 4. Fermer le dialogue et afficher le message
                handleCloseDeleteDialog();
                setSnackbarMessage('Réservation annulée avec succès. Le driver a été notifié.');
                setSnackbarOpen(true);
            } catch (err) {
                console.error("Erreur lors de la suppression de la réservation", err);
                setSnackbarMessage('Erreur lors de l\'annulation de la réservation');
                setSnackbarOpen(true);
            }
        }
    };
    const formatDate = (dateString: string) => format(new Date(dateString), 'PPpp');

    return (
        <AuthProvider>
            <Paper sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>Réservations du véhicule</Typography>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Client</TableCell>
                                <TableCell>Date</TableCell>
                                {/*<TableCell>Destination</TableCell>*/}
                                <TableCell>Places réservées</TableCell>
                                <TableCell>Destination</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={6} align="center">Chargement...</TableCell>
                                </TableRow>
                            ) : error ? (
                                <TableRow>
                                    <TableCell colSpan={6} align="center" sx={{ color: 'error.main' }}>
                                        Erreur lors du chargement des réservations
                                    </TableCell>
                                </TableRow>
                            ) : filteredReservations.length > 0 ? (
                                <>
                                    {filteredReservations.map((reservation) => {
                                        const client = clients.find(c => c.id === reservation.client?.id);
                                        return (
                                            <TableRow key={reservation.id}>
                                                <TableCell>{reservation.id}</TableCell>
                                                <TableCell>{driver?.username || '--'}</TableCell>
                                                <TableCell>{reservation.date && formatDate(reservation.date)}</TableCell>
                                                {/*<TableCell>{reservation.destination}</TableCell>*/}
                                                <TableCell>
                                                    <Chip
                                                        // icon={<SeatIcon />}
                                                        label={reservation.reserved_places}
                                                        color="primary"
                                                        variant="outlined"
                                                    />
                                                </TableCell>
                                                <TableCell>{reservation.destination}</TableCell>


                                                <TableCell>
                                                    <Button
                                                        variant="outlined"
                                                        color="error"
                                                        onClick={() => handleOpenDeleteDialog(reservation.id)}
                                                    >
                                                        Annuler
                                                    </Button>
                                                </TableCell>

                                                {/*<TableCell>{reservation.price} DT</TableCell>*/}
                                            </TableRow>
                                        );
                                    })}
                                    {/*<TableRow>*/}
                                    {/*    <TableCell colSpan={4} align="right"><strong>Total</strong></TableCell>*/}
                                    {/*    <TableCell>*/}
                                    {/*        <Chip*/}
                                    {/*            // icon={<SeatIcon />}*/}
                                    {/*            label={filteredReservations.reduce((sum, r) => sum + r.reserved_places, 0)}*/}
                                    {/*            color="primary"*/}
                                    {/*            variant="outlined"*/}
                                    {/*            sx={{ mr: 1 }}*/}
                                    {/*        />*/}
                                    {/*    </TableCell>*/}


                                    {/*</TableRow>*/}

                                </>
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={6} align="center">
                                        <Typography variant="body1" sx={{ py: 3 }}>
                                            Aucune réservation trouvée
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
            <Dialog
                open={openDeleteDialog}
                onClose={handleCloseDeleteDialog}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                    Confirmer l'annulation
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        Êtes-vous sûr de vouloir annuler cette réservation ? Cette action est irréversible.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDeleteDialog} color="primary">
                        Non
                    </Button>
                    <Button
                        onClick={handleDeleteReservation}
                        color="error"
                        autoFocus
                    >
                        Oui, annuler
                    </Button>
                </DialogActions>
            </Dialog>
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={() => setSnackbarOpen(false)}
                message={snackbarMessage}
            />
        </AuthProvider>

    );
}