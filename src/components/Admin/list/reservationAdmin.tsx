import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Grid,
    Button,
    Card,
    CardContent,
    Divider,
    Avatar,
    Chip,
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
    InputLabel,
    LinearProgress,
    Snackbar,
    Alert
} from '@mui/material';
import {
    DirectionsCar as CarIcon,
    Person as PersonIcon,
    Phone as PhoneIcon,
    EventSeat as SeatIcon,
    Route as RouteIcon,
    Check as CheckIcon,
    Close as CloseIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Search as SearchIcon,
    FilterAlt as FilterIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Reservation, useReservations, Route as RouteType } from "../../../api"; // Import Route type

const ReservationsPage = () => {
    const { data: reservations = [] } = useReservations();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [openDialog, setOpenDialog] = useState(false);
    const [currentReservation, setCurrentReservation] = useState<Reservation | null>(null);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    // Filtrer et trier les réservations
    const filteredReservations = reservations
        .filter(res => {
            const clientName = res.client?.name?.toLowerCase() || '';
            const driverName = res.driver?.name?.toLowerCase() || '';
            const routeName = res.route?.name?.toLowerCase() || '';

            const matchesSearch = searchTerm
                ? clientName.includes(searchTerm.toLowerCase()) ||
                driverName.includes(searchTerm.toLowerCase()) ||
                routeName.includes(searchTerm.toLowerCase())
                : true;

            const matchesStatus = statusFilter !== 'all'
                ? res.status === statusFilter
                : true;

            return matchesSearch && matchesStatus;
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());


    const recentReservations = filteredReservations.slice(0, 3);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    const handleStatusFilterChange = (e: any) => {
        setStatusFilter(e.target.value);
    };

    const handleOpenDialog = (reservation: Reservation | null) => {
        setCurrentReservation(reservation);
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setCurrentReservation(null);
    };

    const handleStatusChange = (reservationId: number, newStatus: 'confirmed' | 'pending' | 'cancelled') => {
        setIsLoading(true);
        // Simuler un appel API
        setTimeout(() => {
            setIsLoading(false);
            showSnackbar('Statut de réservation mis à jour', 'success');
            // Optimistically update the UI
            if (currentReservation && currentReservation.id === reservationId) {
                setCurrentReservation({ ...currentReservation, status: newStatus });
            }
        }, 500);
    };

    const handleDeleteReservation = (reservationId: number) => {
        setIsLoading(true);
        // Simuler un appel API
        setTimeout(() => {
            setIsLoading(false);
            showSnackbar('Réservation supprimée', 'success');
            handleCloseDialog();
            // You might want to update the reservations list here if you're not refetching
        }, 500);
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

    const getRouteDisplay = (route: RouteType) => {
        return `${route && route.departure ? route.departure : ''} → ${route && route.destination ? route.destination : ''}`;
    };

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
                Gestion des Réservations
            </Typography>

            {/* Filtres et recherche */}
            <Paper sx={{ p: 2, mb: 3 }}>
                <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} md={4}>
                        <TextField
                            fullWidth
                            variant="outlined"
                            placeholder="Rechercher une réservation..."
                            InputProps={{
                                startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />
                            }}
                            value={searchTerm}
                            onChange={handleSearchChange}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <FormControl fullWidth>
                            <InputLabel>Statut</InputLabel>
                            <Select
                                value={statusFilter}
                                label="Statut"
                                onChange={handleStatusFilterChange}
                            >
                                <MenuItem value="all">Tous les statuts</MenuItem>
                                <MenuItem value="confirmed">Confirmées</MenuItem>
                                <MenuItem value="pending">En attente</MenuItem>
                                <MenuItem value="cancelled">Annulées</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Button
                            variant="contained"
                            fullWidth
                            onClick={() => navigate('/admin/reservations/new')}
                            startIcon={<PersonIcon />}
                        >
                            Nouvelle Réservation
                        </Button>
                    </Grid>
                    <Grid item xs={12} md={2}>
                        <Button
                            variant="outlined"
                            fullWidth
                            onClick={() => {
                                setSearchTerm('');
                                setStatusFilter('all');
                            }}
                        >
                            Réinitialiser
                        </Button>
                    </Grid>
                </Grid>
            </Paper>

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
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Client</TableCell>
                                <TableCell>Route</TableCell>
                                <TableCell>Driver</TableCell>
                                <TableCell>Date</TableCell>
                                <TableCell>Destination</TableCell>
                                <TableCell>Places</TableCell>
                                <TableCell>Price</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {recentReservations.length > 0 ? (
                                recentReservations.map((reservation) => (
                                    <TableRow key={reservation.id}>
                                        <TableCell>{reservation.id}</TableCell>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                <Avatar sx={{ bgcolor: 'primary.main', mr: 2, width: 32, height: 32 }}>
                                                    {/*{reservation.client.name }*/}
                                                    {reservation.client?.name}
                                                </Avatar>
                                                <Box>
                                                    <Typography>
                                                        {/*{reservation.client.name}*/}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        <PhoneIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                                                        {/*{reservation.client.phone}*/}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                <RouteIcon color="primary" sx={{ mr: 1 }} />
                                                {reservation.route && getRouteDisplay(reservation.route)}
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Typography>
                                                {/*{reservation.driver.name}*/}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {reservation.vehicleId}
                                            </Typography>
                                        </TableCell>
                                        {/*<TableCell>{reservation.date && formatDate(reservation.date)}</TableCell>*/}
                                        <TableCell>
                                            {/*{reservation.date && formatDate(reservation.date.toISOString())}*/}
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                icon={<SeatIcon />}
                                                label={reservation.reserved_place}
                                                color="primary"
                                                variant="outlined"
                                            />
                                        </TableCell>
                                        <TableCell>{reservation.price} DT</TableCell>
                                        <TableCell>
                                            <Chip
                                                label={getStatusLabel(reservation.status)}
                                                color={getStatusColor(reservation.status)}
                                                variant="filled"
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', gap: 1 }}>
                                                <IconButton
                                                    color="primary"
                                                    onClick={() => handleOpenDialog(reservation)}
                                                >
                                                    <EditIcon />
                                                </IconButton>
                                                <IconButton
                                                    color="error"
                                                    onClick={() => {
                                                        setCurrentReservation(reservation);
                                                        setOpenDialog(true);
                                                    }}
                                                >
                                                    <DeleteIcon />
                                                </IconButton>
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={9} align="center">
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

            {/* Dialogue de gestion */}
            <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
                {currentReservation && (
                    <>
                        <DialogTitle>
                            Gérer la réservation {currentReservation.id}
                        </DialogTitle>
                        <DialogContent dividers>
                            <Grid container spacing={2} sx={{ mt: 1 }}>
                                <Grid item xs={12}>
                                    <Typography variant="subtitle2">Client</Typography>
                                    <Typography>
                                        {currentReservation.client.name} ({currentReservation.client.phone})
                                    </Typography>
                                </Grid>
                                <Grid item xs={12}>
                                    <Typography variant="subtitle2">Trajet</Typography>
                                    <Typography>{currentReservation.route && getRouteDisplay(currentReservation.route)}</Typography>
                                </Grid>
                                <Grid item xs={6}>
                                    <Typography variant="subtitle2">Date</Typography>
                                    <Typography>{currentReservation.date && formatDate(currentReservation.date.toISOString())}</Typography>

                                </Grid>
                                <Grid item xs={6}>
                                    <Typography variant="subtitle2">Places</Typography>
                                    <Typography>{currentReservation.reserved_place}</Typography>
                                </Grid>
                                <Grid item xs={6}>
                                    <Typography variant="subtitle2">Prix total</Typography>
                                    <Typography>{currentReservation.price} DH</Typography>
                                </Grid>
                                <Grid item xs={6}>
                                    <Typography variant="subtitle2">Statut</Typography>
                                    <FormControl fullWidth sx={{ mt: 1 }}>
                                        <Select
                                            value={currentReservation.status}
                                            onChange={(e) => {
                                                const newStatus = e.target.value as 'confirmed' | 'pending' | 'cancelled';
                                                setCurrentReservation({
                                                    ...currentReservation,
                                                    status: newStatus
                                                });
                                            }}
                                        >
                                            <MenuItem value="confirmed">Confirmée</MenuItem>
                                            <MenuItem value="pending">En attente</MenuItem>
                                            <MenuItem value="cancelled">Annulée</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                            </Grid>
                        </DialogContent>
                        <DialogActions>
                            <Button
                                onClick={handleCloseDialog}
                                color="inherit"
                                startIcon={<CloseIcon />}
                            >
                                Annuler
                            </Button>
                            <Button
                                onClick={() => handleStatusChange(
                                    currentReservation.id,
                                    currentReservation?.status
                                )}
                                color="primary"
                                variant="contained"
                                startIcon={<CheckIcon />}
                                disabled={isLoading}
                            >
                                {isLoading ? 'Enregistrement...' : 'Enregistrer'}
                            </Button>
                            <Button
                                onClick={() => handleDeleteReservation(currentReservation.id)}
                                color="error"
                                variant="outlined"
                                startIcon={<DeleteIcon />}
                                disabled={isLoading}
                                sx={{ ml: 'auto' }}
                            >
                                Supprimer
                            </Button>
                        </DialogActions>
                    </>
                )}
            </Dialog>

            {/* Snackbar pour les notifications */}
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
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