import {
    useDrivers,
    useDeleteDriver,
    useUpdateDriver,
    useCreateDriver, useVehicles
} from "../../../api";
import React, { useState } from "react";
import {
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton, InputAdornment,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from "@mui/material";
import {
    Delete as DeleteIcon,
    Edit as EditIcon,
    Visibility as VisibilityIcon
} from "@mui/icons-material";
import LockIcon from "@mui/icons-material/Lock";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

interface Driver {
    id: number;
    username: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword?: string;
    vehicleId: number;
    vehicle:{
        id: number;
        numbrPlaces:number;
        vehicleNumber:number;
    }
    availablePlaces: number;
    routeId: number;
    role:"driver";
}

export default function DriversList() {
    const { data: drivers = [], isLoading, error } = useDrivers();
    const { mutate: updateDriver } = useUpdateDriver();
    const { mutate: deleteDriver } = useDeleteDriver();
    const { mutate: createDriver } = useCreateDriver();

    const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
    const [editedDriver, setEditedDriver] = useState<Partial<Driver>>({});
    const [newDriver, setNewDriver] = useState<Partial<Driver>>({ username: '', email: '', phone: '', password: '', confirmPassword: '' });
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [addDialogOpen, setAddDialogOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [passwordError, setPasswordError] = useState(false);
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
    const { data: vehicles = [] } = useVehicles();
    const filteredDrivers = drivers.filter(driver =>
        driver.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        driver.email.toLowerCase().includes(searchTerm.toLowerCase())
    );




    const handleEditClick = (driver: Driver) => {
        setSelectedDriver(driver);
        setEditedDriver({ ...driver });
        setEditDialogOpen(true);
    };

    const handleDeleteClick = (driver: Driver) => {
        setSelectedDriver(driver);
        setDeleteDialogOpen(true);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setEditedDriver(prev => ({ ...prev, [name]: value }));
    };



    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    const handleSaveChanges = () => {
        if (selectedDriver?.id && editedDriver) {
            updateDriver({ id: selectedDriver.id, updatedData: editedDriver}, {
                onSuccess: () => {
                    setEditDialogOpen(false);
                }
            });
        }
    };

    const handleConfirmDelete = () => {
        if (selectedDriver?.id) {
            deleteDriver(selectedDriver.id, {
                onSuccess: () => {
                    setDeleteDialogOpen(false);
                }
            });
        }
    };
    const handleNewDriverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setNewDriver(prev => ({
            ...prev,
            [name]: value
        }));

        if (name === "confirmPassword") {
            setPasswordError(value !== newDriver.password);
        }
    };


    const handleSaveNewDriver = () => {
        if (newDriver.password !== newDriver.confirmPassword) {
            setPasswordError(true);
            return;
        }

        const driverData: Driver = {
            id: Date.now(),
            username: newDriver.username || '',
            email: newDriver.email || '',
            phone: newDriver.phone || '',
            password: newDriver.password || '',
            vehicleId:newDriver.vehicleId || 0,
            vehicle:{
                id:newDriver.vehicle?.id || 0,
                numbrPlaces:newDriver.vehicle?.numbrPlaces || 0,
                vehicleNumber:newDriver.vehicle?.vehicleNumber || 0,
            },
            routeId:newDriver.routeId || 0,
            availablePlaces:newDriver.availablePlaces || 0,
            role:"driver",
            confirmPassword: newDriver.confirmPassword,
        };

        createDriver(driverData, {
            onSuccess: () => {
                setAddDialogOpen(false);
            }
        });
    };
    const handleAddDriver = () => {
        setNewDriver({ username: '', email: '', phone: '', password: '', confirmPassword: '' });
        setAddDialogOpen(true);
    };

    if (isLoading) return <CircularProgress />;
    if (error) return <Typography color="error">Erreur lors du chargement des chauffeurs</Typography>;


    return (
        <Paper sx={{ p: 3, mt: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5">Liste des Chauffeurs</Typography>
                {/*<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>*/}
                {/*    <Button variant="contained" color="primary" onClick={handleAddDriver}>Ajout Driver</Button>*/}
                {/*</Box>*/}
            </Box>

            <TextField
                fullWidth
                placeholder="Rechercher un chauffeur..."
                variant="outlined"
                size="small"
                sx={{ mb: 3 }}
                value={searchTerm}
                onChange={handleSearchChange}
            />

            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Nom</TableCell>
                            <TableCell>Téléphone</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Nombre de véhicule</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredDrivers.length > 0 ? (
                            filteredDrivers.map((driver) => {
                                // const vehicle = vehicles.find(v => v.id === driver.vehicleId);
                                const vehicle = vehicles.find(v => v.id === driver.vehicle?.id);
                                return (
                                    <TableRow key={driver.id}>
                                        <TableCell>{driver.username}</TableCell>
                                        <TableCell>{driver.phone}</TableCell>
                                        <TableCell>{driver.email}</TableCell>
                                        <TableCell>{vehicle ? `${vehicle.plate}` : '--'}</TableCell>
                                        <TableCell align="right">
                                            <IconButton color="secondary" onClick={() => handleEditClick(driver)}>
                                                <EditIcon />
                                            </IconButton>
                                            <IconButton color="error" onClick={() => handleDeleteClick(driver)}>
                                                <DeleteIcon />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                );
                            })
                        ) : (
                            <TableRow>
                                <TableCell colSpan={4} align="center">Aucun chauffeur trouvé</TableCell>
                            </TableRow>
                        )}

                    </TableBody>
                </Table>
            </TableContainer>

            {/* Dialog Modification */}
            <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} fullWidth maxWidth="sm">
                <DialogTitle>Modifier le chauffeur</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Nom d'utilisateur"
                        name="username"
                        fullWidth
                        variant="outlined"
                        value={editedDriver.username || ''}
                        onChange={handleInputChange}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        margin="dense"
                        label="Email"
                        name="email"
                        fullWidth
                        variant="outlined"
                        value={editedDriver.email || ''}
                        onChange={handleInputChange}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        margin="dense"
                        label="Téléphone"
                        name="phone"
                        fullWidth
                        variant="outlined"
                        value={editedDriver.phone || ''}
                        onChange={handleInputChange}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setEditDialogOpen(false)}>Annuler</Button>
                    <Button onClick={handleSaveChanges} color="primary" variant="contained" disabled={isLoading}>
                        {isLoading ? <CircularProgress size={24} /> : 'Enregistrer'}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Dialog Suppression */}
            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
                <DialogTitle>Confirmer la suppression</DialogTitle>
                <DialogContent>
                    <Typography>
                        Êtes-vous sûr de vouloir supprimer le chauffeur {selectedDriver?.username} ? Cette action est irréversible.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>Annuler</Button>
                    <Button onClick={handleConfirmDelete} color="error" variant="contained" disabled={isLoading}>
                        {isLoading ? <CircularProgress size={24} /> : 'Supprimer'}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Dialog Ajout */}
            {/* Dialogue d'ajout de client */}
            <Dialog open={addDialogOpen} onClose={() => setAddDialogOpen(false)} fullWidth maxWidth="sm">
                <DialogTitle>Ajouter un client</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Nom d'utilisateur"
                        name="username"
                        fullWidth
                        variant="outlined"
                        value={newDriver.username}
                        onChange={handleNewDriverChange}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        margin="dense"
                        label="Email"
                        name="email"
                        fullWidth
                        variant="outlined"
                        value={newDriver.email}
                        onChange={handleNewDriverChange}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        margin="dense"
                        label="Téléphone"
                        name="phone"
                        fullWidth
                        variant="outlined"
                        value={newDriver.phone}
                        onChange={handleNewDriverChange}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Mot de passe"
                        name="password"
                        type={passwordVisible ? "text" : "password"}
                        variant="outlined"
                        margin="normal"
                        value={newDriver.password}
                        onChange={handleNewDriverChange}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <LockIcon />
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={() => setPasswordVisible(!passwordVisible)}>
                                        {passwordVisible ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />
                    <TextField
                        fullWidth
                        label="Confirmer le mot de passe"
                        name="confirmPassword"
                        type={confirmPasswordVisible ? "text" : "password"}
                        variant="outlined"
                        margin="normal"
                        value={newDriver.confirmPassword}
                        onChange={handleNewDriverChange}
                        error={passwordError}
                        helperText={passwordError ? "Les mots de passe ne correspondent pas" : ""}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)}>
                                        {confirmPasswordVisible ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setAddDialogOpen(false)}>Annuler</Button>
                    <Button
                        onClick={handleSaveNewDriver}
                        color="primary"
                        variant="contained"
                    >
                        Ajouter
                    </Button>
                </DialogActions>
            </Dialog>
        </Paper>
    );
}
