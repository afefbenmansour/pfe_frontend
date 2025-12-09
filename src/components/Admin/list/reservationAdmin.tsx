// import React, { useState, useEffect } from 'react';
// import {
//     Box,
//     Paper,
//     Typography,
//     Grid,
//     Button,
//     Card,
//     CardContent,
//     Divider,
//     Avatar,
//     Chip,
//     Table,
//     TableBody,
//     TableCell,
//     TableContainer,
//     TableHead,
//     TableRow,
//     IconButton,
//     Dialog,
//     DialogTitle,
//     DialogContent,
//     DialogActions,
//     TextField,
//     MenuItem,
//     Select,
//     FormControl,
//     InputLabel,
//     LinearProgress,
//     Snackbar,
//     Alert, InputAdornment
// } from '@mui/material';
// import {
//     DirectionsCar as CarIcon,
//     Person as PersonIcon,
//     Phone as PhoneIcon,
//     EventSeat as SeatIcon,
//     Route as RouteIcon,
//     Check as CheckIcon,
//     Close as CloseIcon,
//     Edit as EditIcon,
//     Delete as DeleteIcon,
//     Search as SearchIcon,
//     FilterAlt as FilterIcon
// } from '@mui/icons-material';
// import { useNavigate } from 'react-router-dom';
// import { format } from 'date-fns';
// import { fr } from 'date-fns/locale';
// import {
//     Reservation,
//     Route as RouteType,
//     useAllReservations,
//     useClients,
//     useDrivers,
//     useReservations, useUpdateDriver, useUpdateReservation
// } from "../../../api"; // Import Route type
//
// const ReservationsPage = () => {
//     const { data: reservations = [] } = useReservations();
//     const [searchTerm, setSearchTerm] = useState('');
//     const { mutate: updateReservation } = useUpdateReservation();
//     const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
//     const [editedReservation, setEditedReservation] = useState<Partial<Reservation>>({});
//     const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
//
//     const [statusFilter, setStatusFilter] = useState<string>('all');
//     const [openDialog, setOpenDialog] = useState(false);
//     const [editDialogOpen, setEditDialogOpen] = useState(false);
//
//     const [currentReservation, setCurrentReservation] = useState<Reservation | null>(null);
//     const [snackbarOpen, setSnackbarOpen] = useState(false);
//     const [snackbarMessage, setSnackbarMessage] = useState('');
//     const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');
//     const [isLoading, setIsLoading] = useState(false);
//     const filteredReservations = reservations.filter(reservation =>
//         reservation.client.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         reservation.driver.username.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//     const navigate = useNavigate();
//
//     // Filtrer et trier les réservations
//     // const filteredReservations = reservations
//     //     .filter(res => {
//     //         const clientName = res.client?.username?.toLowerCase() || '';
//     //         const driverName = res.?.name?.toLowerCase() || '';
//     //         const routeName = res.route?.name?.toLowerCase() || '';
//     //
//     //         const matchesSearch = searchTerm
//     //             ? clientName.includes(searchTerm.toLowerCase()) ||
//     //             driverName.includes(searchTerm.toLowerCase()) ||
//     //             routeName.includes(searchTerm.toLowerCase())
//     //             : true;
//     //
//     //         const matchesStatus = statusFilter !== 'all'
//     //             ? res.status === statusFilter
//     //             : true;
//     //
//     //         return matchesSearch && matchesStatus;
//     //     })
//     //     .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
//
//
//     // const recentReservations = filteredReservations.slice(0, 3);
//
//     const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         setSearchTerm(e.target.value);
//     };
//
//     const handleStatusFilterChange = (e: any) => {
//         setStatusFilter(e.target.value);
//     };
//
//     const handleOpenDialog = (reservation: Reservation | null) => {
//         setCurrentReservation(reservation);
//         setOpenDialog(true);
//     };
//
//     const handleCloseDialog = () => {
//         setOpenDialog(false);
//         setCurrentReservation(null);
//     };
//
//     const handleEditClick = (reservation:Reservation) => {
//         setSelectedReservation(reservation);
//         setEditedReservation({ ...reservation });
//         setEditDialogOpen(true);
//     };
//     const handleDeleteClick = (reservation: Reservation) => {
//         setSelectedReservation(reservation);
//         setDeleteDialogOpen(true);
//
//     };
//     const handleDeleteReservation = () => {
//         setIsLoading(true);
//         // Simuler un appel API
//         setTimeout(() => {
//             setIsLoading(false);
//             showSnackbar('Réservation supprimée', 'success');
//             handleCloseDialog();
//             // You might want to update the reservations list here if you're not refetching
//         }, 500);
//     }
//     const handleSaveChanges = () => {
//         if (selectedReservation?.id && editedReservation) {
//             updateReservation({ id: selectedReservation.id, updatedData: editedReservation}, {
//                 onSuccess: () => {
//                     setEditDialogOpen(false);
//                 }
//             });
//         }
//         setIsLoading(true);
//         // Simuler un appel API
//         setTimeout(() => {
//             setIsLoading(false);
//             showSnackbar('Statut de réservation mis à jour', 'success');
//             // Optimistically update the UI
//             if (currentReservation && currentReservation.id === reservation.id) {
//                 setCurrentReservation({ ...currentReservation, status:"cancelled" });
//             }
//         }, 500);
//     };
//
//
//
//     const showSnackbar = (message: string, severity: 'success' | 'error') => {
//         setSnackbarMessage(message);
//         setSnackbarSeverity(severity);
//         setSnackbarOpen(true);
//     };
//
//     const handleCloseSnackbar = () => {
//         setSnackbarOpen(false);
//     };
//
//     const formatDate = (dateString: string) => {
//         return format(new Date(dateString), 'PPpp');
//     };
//
//     const getStatusColor = (status: string) => {
//         switch (status) {
//             case 'confirmed': return 'success';
//             case 'pending': return 'warning';
//             case 'cancelled': return 'error';
//             default: return 'default';
//         }
//     };
//
//     const getStatusLabel = (status: string) => {
//         switch (status) {
//             case 'confirmed': return 'Confirmée';
//             case 'pending': return 'En attente';
//             case 'cancelled': return 'Annulée';
//             default: return 'Inconnu';
//         }
//     };
//     const { data: drivers = [] } = useDrivers();
//     const { data: clients = [] } = useClients();
//     const getRouteDisplay = (route: RouteType) => {
//         return `${route && route.departure ? route.departure : ''} → ${route && route.destination ? route.destination : ''}`;
//     };
//
//     return (
//         <Box sx={{ p: 3 }}>
//             <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
//                 Gestion des Réservations
//             </Typography>
//
//
//
//
//             {/* Statistiques */}
//             <Grid container spacing={3} sx={{ mb: 3 }}>
//                 <Grid item xs={12} sm={6} md={3}>
//                     <Card>
//                         <CardContent>
//                             <Typography color="textSecondary" gutterBottom>
//                                 Total Réservations
//                             </Typography>
//                             <Typography variant="h4">{reservations.length}</Typography>
//                             <LinearProgress variant="determinate" value={100} color="primary" sx={{ mt: 2 }} />
//                         </CardContent>
//                     </Card>
//                 </Grid>
//                 <Grid item xs={12} sm={6} md={3}>
//                     <Card>
//                         <CardContent>
//                             <Typography color="textSecondary" gutterBottom>
//                                 Confirmées
//                             </Typography>
//                             <Typography variant="h4">
//                                 {reservations.filter(r => r.status === 'confirmed').length}
//                             </Typography>
//                             <LinearProgress
//                                 variant="determinate"
//                                 value={(reservations.filter(r => r.status === 'confirmed').length / reservations.length) * 100 || 0}
//                                 color="success"
//                                 sx={{ mt: 2 }}
//                             />
//                         </CardContent>
//                     </Card>
//                 </Grid>
//                 <Grid item xs={12} sm={6} md={3}>
//                     <Card>
//                         <CardContent>
//                             <Typography color="textSecondary" gutterBottom>
//                                 En attente
//                             </Typography>
//                             <Typography variant="h4">
//                                 {reservations.filter(r => r.status === 'pending').length}
//                             </Typography>
//                             <LinearProgress
//                                 variant="determinate"
//                                 value={(reservations.filter(r => r.status === 'pending').length / reservations.length) * 100 || 0}
//                                 color="warning"
//                                 sx={{ mt: 2 }}
//                             />
//                         </CardContent>
//                     </Card>
//                 </Grid>
//                 <Grid item xs={12} sm={6} md={3}>
//                     <Card>
//                         <CardContent>
//                             <Typography color="textSecondary" gutterBottom>
//                                 Annulées
//                             </Typography>
//                             <Typography variant="h4">
//                                 {reservations.filter(r => r.status === 'cancelled').length}
//                             </Typography>
//                             <LinearProgress
//                                 variant="determinate"
//                                 value={(reservations.filter(r => r.status === 'cancelled').length / reservations.length) * 100 || 0}
//                                 color="error"
//                                 sx={{ mt: 2 }}
//                             />
//                         </CardContent>
//                     </Card>
//                 </Grid>
//             </Grid>
//
//             {/* Tableau des réservations */}
//             <Paper sx={{ p: 2 }}>
//
//                             <TextField
//                                 fullWidth
//                                 variant="outlined"
//                                 placeholder="Rechercher une réservation..."
//                                 InputProps={{
//                                     startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />
//                                 }}
//                                 value={searchTerm}
//                                 onChange={handleSearchChange}
//                             />
//
//                 <TableContainer>
//                     <Table>
//                         <TableHead>
//                             <TableRow>
//                                 <TableCell>ID</TableCell>
//                                 <TableCell>Client</TableCell>
//                                 <TableCell>Driver</TableCell>
//                                 <TableCell>Date</TableCell>
//                                 <TableCell>Destination</TableCell>
//                                 <TableCell>Places</TableCell>
//                                 <TableCell>Price</TableCell>
//                                 <TableCell>Status</TableCell>
//                                 <TableCell>Actions</TableCell>
//                             </TableRow>
//                         </TableHead>
//                         <TableBody>
//                             {filteredReservations.length > 0 ? (
//                                 filteredReservations.map((reservation) => {
//                                     console.log(reservation)
//                                     const driver = drivers.find(d=> d.id === reservation.driver?.id) ;
//                                     const client = clients.find(c=> c.id === reservation.client?.id) ;
//
//                                     return(
//                                     <TableRow key={reservation.id}>
//                                         <TableCell>{reservation.id}</TableCell>
//                                         <TableCell>
//                                             <Box sx={{ display: 'flex', alignItems: 'center' }}>
//
//                                                 <Box>
//                                                     <Typography>
//                                                         {client ? client.username : '--'}
//                                                     </Typography>
//
//
//
//
//                                                 </Box>
//                                             </Box>
//                                         </TableCell>
//
//                                         <TableCell>
//                                             <Typography>
//                                                 {driver ?  driver.username : '--'}
//                                                 {/*{reservation.vehicle?.driver && reservation.vehicle?.driver.id}*/}
//                                             </Typography>
//                                         </TableCell>
//                                         {/*<TableCell>{reservation.date && formatDate(reservation.date)}</TableCell>*/}
//                                         <TableCell>
//                                             {reservation.date && formatDate(reservation.date)}
//                                         </TableCell>
//                                         <TableCell>{reservation.destination}</TableCell>
//                                         <TableCell>
//                                             <Chip
//                                                 icon={<SeatIcon />}
//                                                 label={reservation.reserved_places}
//                                                 color="primary"
//                                                 variant="outlined"
//                                             />
//                                         </TableCell>
//                                         <TableCell>{reservation.price} DT</TableCell>
//                                         <TableCell>
//                                             <Chip
//                                                 label={getStatusLabel(reservation.status)}
//                                                 color={getStatusColor(reservation.status)}
//                                                 variant="filled"
//                                             />
//                                         </TableCell>
//                                         <TableCell>
//                                             <Box sx={{ display: 'flex', gap: 1 }}>
//                                                 <IconButton
//                                                     color="primary"
//                                                     onClick={() => handleEditClick(reservation)}
//                                                 >
//                                                     <EditIcon />
//                                                 </IconButton>
//                                                 <IconButton
//                                                     color="error"
//                                                     onClick={() => {
//                                                         setCurrentReservation(reservation);
//                                                         setOpenDialog(true);
//                                                     }}
//                                                 >
//                                                     <DeleteIcon />
//                                                 </IconButton>
//                                             </Box>
//                                         </TableCell>
//                                     </TableRow>
//                                 )})
//                             ) : (
//                                 <TableRow>
//                                     <TableCell colSpan={9} align="center">
//                                         <Typography variant="body1" sx={{ py: 3 }}>
//                                             Aucune réservation trouvée
//                                         </Typography>
//                                     </TableCell>
//                                 </TableRow>
//                             )}
//                         </TableBody>
//                     </Table>
//                 </TableContainer>
//             </Paper>
//
//             {/* Dialogue de gestion */}
//             <Dialog open={editDialogOpen} onClose={handleCloseDialog} fullWidth maxWidth="sm">
//                 {currentReservation && (
//                     <>
//                         <DialogTitle>
//                             Gérer la réservation {currentReservation.id}
//                         </DialogTitle>
//                         <DialogContent dividers>
//                             <Grid container spacing={2} sx={{ mt: 1 }}>
//                                 <Grid item xs={12}>
//                                     <Typography variant="subtitle2">Client</Typography>
//                                     <TextField
//                                         fullWidth
//                                         value={currentReservation.client.username}
//                                         onChange={(e) => setCurrentReservation({
//                                             ...currentReservation,
//                                             client: {
//                                                 ...currentReservation.client,
//                                                 username: e.target.value
//                                             }
//                                         })}
//                                         margin="normal"
//                                         variant="outlined"
//                                     />
//                                     <TextField
//                                         fullWidth
//                                         value={currentReservation.client.phone}
//                                         onChange={(e) => setCurrentReservation({
//                                             ...currentReservation,
//                                             client: {
//                                                 ...currentReservation.client,
//                                                 phone: e.target.value
//                                             }
//                                         })}
//                                         margin="normal"
//                                         variant="outlined"
//                                     />
//                                 </Grid>
//                                 <Grid item xs={12}>
//                                     <Typography variant="subtitle2">Trajet</Typography>
//                                     <TextField
//                                         fullWidth
//                                         value={currentReservation.destination}
//                                         onChange={(e) => setCurrentReservation({
//                                             ...currentReservation,
//                                             destination: e.target.value
//                                         })}
//                                         margin="normal"
//                                         variant="outlined"
//                                     />
//                                 </Grid>
//                                 <Grid item xs={6}>
//                                     <Typography variant="subtitle2">Date</Typography>
//                                     <TextField
//                                         fullWidth
//                                         type="date"
//                                         value={currentReservation.date ? currentReservation.date.split('T')[0] : ''}
//                                         onChange={(e) => setCurrentReservation({
//                                             ...currentReservation,
//                                             date: e.target.value
//                                         })}
//                                         margin="normal"
//                                         variant="outlined"
//                                         InputLabelProps={{
//                                             shrink: true,
//                                         }}
//                                     />
//                                 </Grid>
//                                 <Grid item xs={6}>
//                                     <Typography variant="subtitle2">Places</Typography>
//                                     <TextField
//                                         fullWidth
//                                         type="number"
//                                         value={currentReservation.reserved_places}
//                                         onChange={(e) => setCurrentReservation({
//                                             ...currentReservation,
//                                             reserved_places: parseInt(e.target.value) || 0
//                                         })}
//                                         margin="normal"
//                                         variant="outlined"
//                                     />
//                                 </Grid>
//                                 <Grid item xs={6}>
//                                     <Typography variant="subtitle2">Prix total</Typography>
//                                     <TextField
//                                         fullWidth
//                                         type="number"
//                                         value={currentReservation.price}
//                                         onChange={(e) => setCurrentReservation({
//                                             ...currentReservation,
//                                             price: parseFloat(e.target.value) || 0
//                                         })}
//                                         margin="normal"
//                                         variant="outlined"
//                                         InputProps={{
//                                             endAdornment: <InputAdornment position="end">DT</InputAdornment>,
//                                         }}
//                                     />
//                                 </Grid>
//                                 <Grid item xs={6}>
//                                     <Typography variant="subtitle2">Statut</Typography>
//                                     <FormControl fullWidth sx={{ mt: 1 }}>
//                                         <Select
//                                             value={currentReservation.status}
//                                             onChange={(e) => {
//                                                 const newStatus = e.target.value as 'confirmed' | 'pending' | 'cancelled';
//                                                 setCurrentReservation({
//                                                     ...currentReservation,
//                                                     status: newStatus
//                                                 });
//                                             }}
//                                         >
//                                             <MenuItem value="confirmed">Confirmée</MenuItem>
//                                             <MenuItem value="pending">En attente</MenuItem>
//                                             <MenuItem value="cancelled">Annulée</MenuItem>
//                                         </Select>
//                                     </FormControl>
//                                 </Grid>
//                             </Grid>
//                         </DialogContent>
//                         <DialogActions>
//                             <Button
//                                 onClick={handleCloseDialog}
//                                 color="inherit"
//                                 startIcon={<CloseIcon />}
//                             >
//                                 Annuler
//                             </Button>
//                             <Button
//                                 onClick={() => handleSaveChanges(
//                                                         currentReservation.id,
//                                                         currentReservation?.status
//                                                     )}
//                                 color="primary"
//                                 variant="contained"
//                                 startIcon={<CheckIcon />}
//                                 disabled={isLoading}
//                             >
//                                 {isLoading ? 'Enregistrement...' : 'Enregistrer'}
//                             </Button>
//                             <Button
//                                 onClick={() => handleDeleteReservation(currentReservation.id)}
//                                 color="error"
//                                 variant="outlined"
//                                 startIcon={<DeleteIcon />}
//                                 disabled={isLoading}
//                                 sx={{ ml: 'auto' }}
//                             >
//                                 Supprimer
//                             </Button>
//                         </DialogActions>
//                     </>
//                 )}
//             </Dialog>
//             {/*<Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">*/}
//             {/*    {currentReservation && (*/}
//             {/*        <>*/}
//             {/*            <DialogTitle>*/}
//             {/*                Gérer la réservation {currentReservation.id}*/}
//             {/*            </DialogTitle>*/}
//             {/*            <DialogContent dividers>*/}
//             {/*                <Grid container spacing={2} sx={{ mt: 1 }}>*/}
//             {/*                    <Grid item xs={12}>*/}
//             {/*                        <Typography variant="subtitle2">Client</Typography>*/}
//             {/*                        <Typography>*/}
//             {/*                            {currentReservation.client.username} ({currentReservation.client.phone})*/}
//             {/*                        </Typography>*/}
//             {/*                    </Grid>*/}
//             {/*                    <Grid item xs={12}>*/}
//             {/*                        <Typography variant="subtitle2">Trajet</Typography>*/}
//             {/*                        <Typography>{currentReservation.destination}</Typography>*/}
//             {/*                    </Grid>*/}
//             {/*                    <Grid item xs={6}>*/}
//             {/*                        <Typography variant="subtitle2">Date</Typography>*/}
//             {/*                        <Typography>{currentReservation.date && formatDate(currentReservation.date)}</Typography>*/}
//
//             {/*                    </Grid>*/}
//             {/*                    <Grid item xs={6}>*/}
//             {/*                        <Typography variant="subtitle2">Places</Typography>*/}
//             {/*                        <Typography>{currentReservation.reserved_places}</Typography>*/}
//             {/*                    </Grid>*/}
//             {/*                    <Grid item xs={6}>*/}
//             {/*                        <Typography variant="subtitle2">Prix total</Typography>*/}
//             {/*                        <Typography>{currentReservation.price} DH</Typography>*/}
//             {/*                    </Grid>*/}
//             {/*                    <Grid item xs={6}>*/}
//             {/*                        <Typography variant="subtitle2">Statut</Typography>*/}
//             {/*                        <FormControl fullWidth sx={{ mt: 1 }}>*/}
//             {/*                            <Select*/}
//             {/*                                value={currentReservation.status}*/}
//             {/*                                onChange={(e) => {*/}
//             {/*                                    const newStatus = e.target.value as 'confirmed' | 'pending' | 'cancelled';*/}
//             {/*                                    setCurrentReservation({*/}
//             {/*                                        ...currentReservation,*/}
//             {/*                                        status: newStatus*/}
//             {/*                                    });*/}
//             {/*                                }}*/}
//             {/*                            >*/}
//             {/*                                <MenuItem value="confirmed">Confirmée</MenuItem>*/}
//             {/*                                <MenuItem value="pending">En attente</MenuItem>*/}
//             {/*                                <MenuItem value="cancelled">Annulée</MenuItem>*/}
//             {/*                            </Select>*/}
//             {/*                        </FormControl>*/}
//             {/*                    </Grid>*/}
//             {/*                </Grid>*/}
//             {/*            </DialogContent>*/}
//             {/*            <DialogActions>*/}
//             {/*                <Button*/}
//             {/*                    onClick={handleCloseDialog}*/}
//             {/*                    color="inherit"*/}
//             {/*                    startIcon={<CloseIcon />}*/}
//             {/*                >*/}
//             {/*                    Annuler*/}
//             {/*                </Button>*/}
//             {/*                <Button*/}
//             {/*                    onClick={() => handleStatusChange(*/}
//             {/*                        currentReservation.id,*/}
//             {/*                        currentReservation?.status*/}
//             {/*                    )}*/}
//             {/*                    color="primary"*/}
//             {/*                    variant="contained"*/}
//             {/*                    startIcon={<CheckIcon />}*/}
//             {/*                    disabled={isLoading}*/}
//             {/*                >*/}
//             {/*                    {isLoading ? 'Enregistrement...' : 'Enregistrer'}*/}
//             {/*                </Button>*/}
//             {/*                <Button*/}
//             {/*                    onClick={() => handleDeleteReservation(currentReservation.id)}*/}
//             {/*                    color="error"*/}
//             {/*                    variant="outlined"*/}
//             {/*                    startIcon={<DeleteIcon />}*/}
//             {/*                    disabled={isLoading}*/}
//             {/*                    sx={{ ml: 'auto' }}*/}
//             {/*                >*/}
//             {/*                    Supprimer*/}
//             {/*                </Button>*/}
//             {/*            </DialogActions>*/}
//             {/*        </>*/}
//             {/*    )}*/}
//             {/*</Dialog>*/}
//
//             {/* Snackbar pour les notifications */}
//             <Snackbar
//                 open={snackbarOpen}
//                 autoHideDuration={6000}
//                 onClose={handleCloseSnackbar}
//                 anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//             >
//                 <Alert
//                     onClose={handleCloseSnackbar}
//                     severity={snackbarSeverity}
//                     sx={{ width: '100%' }}
//                 >
//                     {snackbarMessage}
//                 </Alert>
//             </Snackbar>
//         </Box>
//     );
// };
//
// export default ReservationsPage;




import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Grid,
    Button,
    Card,
    CardContent,
    LinearProgress,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
    Select,
    FormControl,
    InputAdornment,
    Snackbar,
    Alert,
    Chip, InputLabel
} from '@mui/material';
import {
    Edit as EditIcon,
    Delete as DeleteIcon,
    Search as SearchIcon,
    Check as CheckIcon,
    Close as CloseIcon
} from '@mui/icons-material';
import { format } from 'date-fns';
import {
    Reservation,
    useClients,
    useDeleteReservation,
    useReservations,
    useRoutes,
    useUpdateReservation
} from "../../../api";

const ReservationsPage = () => {
    const { data: reservations = [], isLoading: isLoadingReservations } = useReservations();
    const { mutate: updateReservation } = useUpdateReservation();
    const { mutate: deleteReservation } = useDeleteReservation();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
    const [editedReservation, setEditedReservation] = useState<Partial<Reservation>>({});

    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');
    const { data: routes = [] } = useRoutes();

    const filteredReservations = reservations.filter(reservation =>
        reservation.client.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reservation.driver.username.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    const handleEditClick = (reservation: Reservation) => {
        setSelectedReservation(reservation);
        setEditDialogOpen(true);
        setEditedReservation({...reservation});
    };

    const handleDeleteClick = (reservation: Reservation) => {
        setSelectedReservation(reservation);
        setDeleteDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (selectedReservation) {
            deleteReservation(selectedReservation.id, {
                onSuccess: () => {
                    showSnackbar('Réservation supprimée avec succès', 'success');
                    setDeleteDialogOpen(false);
                },
                onError: () => {
                    showSnackbar('Erreur lors de la suppression', 'error');
                }
            });
        }
    };

    const handleSaveChanges = () => {
        if (selectedReservation?.id && editedReservation) {
            updateReservation({ id: selectedReservation.id, updatedData: editedReservation}, {
                onSuccess: () => {
                    setEditDialogOpen(false);
                }
            });
        }
    };

    const showSnackbar = (message: string, severity: 'success' | 'error') => {
        setSnackbarMessage(message);
        setSnackbarSeverity(severity);
        setSnackbarOpen(true);
    };

    const handleCloseSnackbar = () => {
        setSnackbarOpen(false);
    };

    const formatDate = (dateString: string) => {
        return format(new Date(dateString), 'PPpp');
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'confirmed': return 'success';
            case 'pending': return 'warning';
            case 'cancelled': return 'error';
            default: return 'default';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'confirmed': return 'Confirmée';
            case 'pending': return 'En attente';
            case 'cancelled': return 'Annulée';
            default: return 'Inconnu';
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
                Gestion des Réservations
            </Typography>

            {/* Statistiques */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom>
                                Total Réservations
                            </Typography>
                            <Typography variant="h4">{reservations.length}</Typography>
                            <LinearProgress variant="determinate" value={100} color="primary" sx={{ mt: 2 }} />
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom>
                                Confirmées
                            </Typography>
                            <Typography variant="h4">
                                {reservations.filter(r => r.status === 'confirmed').length}
                            </Typography>
                            <LinearProgress
                                variant="determinate"
                                value={(reservations.filter(r => r.status === 'confirmed').length / reservations.length) * 100 || 0}
                                color="success"
                                sx={{ mt: 2 }}
                            />
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom>
                                En attente
                            </Typography>
                            <Typography variant="h4">
                                {reservations.filter(r => r.status === 'pending').length}
                            </Typography>
                            <LinearProgress
                                variant="determinate"
                                value={(reservations.filter(r => r.status === 'pending').length / reservations.length) * 100 || 0}
                                color="warning"
                                sx={{ mt: 2 }}
                            />
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom>
                                Annulées
                            </Typography>
                            <Typography variant="h4">
                                {reservations.filter(r => r.status === 'cancelled').length}
                            </Typography>
                            <LinearProgress
                                variant="determinate"
                                value={(reservations.filter(r => r.status === 'cancelled').length / reservations.length) * 100 || 0}
                                color="error"
                                sx={{ mt: 2 }}
                            />
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Tableau des réservations */}
            <Paper sx={{ p: 2 }}>
                <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Rechercher une réservation..."
                    InputProps={{
                        startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />
                    }}
                    value={searchTerm}
                    onChange={handleSearchChange}
                    sx={{ mb: 2 }}
                />

                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Client</TableCell>
                                <TableCell>Chauffeur</TableCell>
                                <TableCell>Date</TableCell>
                                <TableCell>Destination</TableCell>
                                <TableCell>Places</TableCell>
                                {/*<TableCell>Prix</TableCell>*/}
                                <TableCell>Statut</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredReservations.length > 0 ? (
                                filteredReservations.map((reservation) => {
                                    const route = routes.find(c => c.id === reservation.driver.id);

                                    return(
                                    <TableRow key={reservation.id}>
                                        <TableCell>{reservation.id}</TableCell>
                                        <TableCell>{reservation.client.username}</TableCell>
                                        <TableCell>{reservation.driver.username}</TableCell>
                                        <TableCell>{formatDate(reservation.date)}</TableCell>
                                        <TableCell>{reservation.destination}</TableCell>
                                        <TableCell>{reservation.reserved_places}</TableCell>
                                        {/*<TableCell>{route ? `${route.price}` : ''} DT</TableCell>*/}
                                        <TableCell>
                                            <Chip
                                                label={getStatusLabel(reservation.status)}
                                                color={getStatusColor(reservation.status)}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <IconButton
                                                color="primary"
                                                onClick={() => handleEditClick(reservation)}
                                            >
                                                <EditIcon />
                                            </IconButton>
                                            <IconButton
                                                color="error"
                                                onClick={() => handleDeleteClick(reservation)}
                                            >
                                                <DeleteIcon />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                )})
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={9} align="center">
                                        <Typography variant="body1" sx={{ py: 3 }}>
                                            Aucune réservation trouvée
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            )
                            }
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>

            {/* Dialogue d'édition */}
            <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} fullWidth maxWidth="sm">
                {selectedReservation && (
                    <>
                        <DialogTitle>Modifier la réservation</DialogTitle>
                        <DialogContent dividers>
                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Client"
                                        value={selectedReservation.client.username}
                                        disabled
                                        margin="normal"
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Destination"
                                        value={selectedReservation.destination}
                                        onChange={(e) => setSelectedReservation({
                                            ...selectedReservation,
                                            destination: e.target.value
                                        })}
                                        margin="normal"
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField
                                        fullWidth
                                        label="Date"
                                        type="datetime-local"
                                        value={selectedReservation.date}
                                        onChange={(e) => setSelectedReservation({
                                            ...selectedReservation,
                                            date: e.target.value
                                        })}
                                        margin="normal"
                                        InputLabelProps={{
                                            shrink: true,
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField
                                        fullWidth
                                        label="Places"
                                        type="number"
                                        value={selectedReservation.reserved_places}
                                        onChange={(e) => setSelectedReservation({
                                            ...selectedReservation,
                                            reserved_places: parseInt(e.target.value)
                                        })}
                                        margin="normal"
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField
                                        fullWidth
                                        label="Prix"
                                        type="number"
                                        value={selectedReservation.price}
                                        onChange={(e) => setSelectedReservation({
                                            ...selectedReservation,
                                            price: parseFloat(e.target.value)
                                        })}
                                        margin="normal"
                                        InputProps={{
                                            endAdornment: <InputAdornment position="end">DT</InputAdornment>,
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <FormControl fullWidth margin="normal">
                                        <InputLabel>Statut</InputLabel>
                                        <Select
                                            value={selectedReservation.status}
                                            onChange={(e) => setSelectedReservation({
                                                ...selectedReservation,
                                                status: e.target.value as any
                                            })}
                                            label="Statut"
                                        >
                                            <MenuItem value="pending">En attente</MenuItem>
                                            <MenuItem value="confirmed">Confirmée</MenuItem>
                                            <MenuItem value="cancelled">Annulée</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                            </Grid>
                        </DialogContent>
                        <DialogActions>
                            <Button
                                onClick={() => setEditDialogOpen(false)}
                                startIcon={<CloseIcon />}
                            >
                                Annuler
                            </Button>
                            <Button
                                onClick={handleSaveChanges}
                                color="primary"
                                variant="contained"
                                startIcon={<CheckIcon />}
                            >
                                Enregistrer
                            </Button>
                        </DialogActions>
                    </>
                )}
            </Dialog>

            {/* Dialogue de suppression */}
            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
                <DialogTitle>Confirmer la suppression</DialogTitle>
                <DialogContent>
                    <Typography>
                        Êtes-vous sûr de vouloir supprimer la réservation de {selectedReservation?.client.username} ?
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>Annuler</Button>
                    <Button
                        onClick={handleConfirmDelete}
                        color="error"
                        variant="contained"
                        startIcon={<DeleteIcon />}
                    >
                        Supprimer
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar pour les notifications */}
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbarSeverity}
                    sx={{ width: '100%' }}
                >
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default ReservationsPage;