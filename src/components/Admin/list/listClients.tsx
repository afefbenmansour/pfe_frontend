import { useClients, useDeleteClient, useUpdateClient, useCreateClient } from "../../../api";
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
import { Delete as DeleteIcon, Edit as EditIcon, Visibility as VisibilityIcon } from "@mui/icons-material";
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import LockIcon from "@mui/icons-material/Lock";

interface Client {
    id: number;
    username: string;
    email: string;
    password: string;
    phone: string;
    vehicleId: number;
    routeId: number;
    availablePlaces: number;
    confirmPassword?: string;
    role:"client";
}

export default function ClientsList() {
    const { data: clients = [], isLoading, error } = useClients();
    const { mutate: updateClient } = useUpdateClient();
    const { mutate: deleteClient } = useDeleteClient();
    const { mutate: createClient } = useCreateClient();

    const [selectedClient, setSelectedClient] = useState<Client | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [editedClient, setEditedClient] = useState<Partial<Client>>({});
    const [addDialogOpen, setAddDialogOpen] = useState(false);
    const [newClient, setNewClient] = useState<Partial<Client>>({ username: '', email: '', phone: '', password: '', confirmPassword: '' });
    const [searchTerm, setSearchTerm] = useState('');

    const [passwordVisible, setPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
    const [passwordError, setPasswordError] = useState(false);

    const filteredClients = clients.filter(client =>
        client.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleEditClick = (client: Client) => {
        setSelectedClient(client);
        setEditedClient({ ...client });
        setEditDialogOpen(true);
    };

    const handleAddClient = () => {
        setNewClient({ username: '', email: '', phone: '', password: '', confirmPassword: '' });
        setAddDialogOpen(true);
    };

    const handleDeleteClick = (client: Client) => {
        setSelectedClient(client);
        setDeleteDialogOpen(true);
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setEditedClient(prev => ({ ...prev, [name]: value }));
    };

    const handleNewClientChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setNewClient(prev => ({
            ...prev,
            [name]: value
        }));

        if (name === "confirmPassword") {
            setPasswordError(value !== newClient.password);
        }
    };

    const handleSaveChanges = () => {
        if (selectedClient?.id && editedClient) {
            updateClient({ id: selectedClient.id, updatedData: editedClient }, {
                onSuccess: () => {
                    setEditDialogOpen(false);
                }
            });
        }
    };

    const handleConfirmDelete = () => {
        if (selectedClient?.id) {
            deleteClient(selectedClient.id, {
                onSuccess: () => {
                    setDeleteDialogOpen(false);
                }
            });
        }
    };

    const handleSaveNewClient = () => {
        if (newClient.password !== newClient.confirmPassword) {
            setPasswordError(true);
            return;
        }

        const clientData: Client = {
            id: Date.now(),
            username: newClient.username || '',
            email: newClient.email || '',
            phone: newClient.phone || '',
            password: newClient.password || '',
            vehicleId: newClient.vehicleId || 0,
            routeId: newClient.routeId || 0,
            availablePlaces: newClient.availablePlaces || 0,
            role: "client",
            confirmPassword: newClient.confirmPassword,
        };

        createClient(clientData, {
            onSuccess: () => {
                setAddDialogOpen(false);
            }
        });
    };

    if (isLoading) return <CircularProgress />;
    if (error) return <Typography color="error">Erreur lors du chargement des clients</Typography>;

    return (
        <Paper sx={{ p: 3, mt: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5">Liste des Clients</Typography>
                {/*<Button variant="contained" color="primary" onClick={handleAddClient}>Ajout Client</Button>*/}
            </Box>

            <TextField
                fullWidth
                placeholder="Rechercher un client..."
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
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredClients.length > 0 ? (
                            filteredClients.map((client) => (
                                <TableRow key={client.id}>
                                    <TableCell>{client.username}</TableCell>
                                    <TableCell>{client.phone}</TableCell>
                                    <TableCell>{client.email}</TableCell>
                                    <TableCell align="right">
                                        <IconButton color="primary">
                                            <VisibilityIcon />
                                        </IconButton>
                                        <IconButton
                                            color="secondary"
                                            onClick={() => handleEditClick(client)}
                                        >
                                            <EditIcon />
                                        </IconButton>
                                        <IconButton
                                            color="error"
                                            onClick={() => handleDeleteClick(client)}
                                        >
                                            <DeleteIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} align="center">
                                    Aucun client trouvé
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Dialogue de modification */}
            <Dialog
                open={editDialogOpen}
                onClose={() => setEditDialogOpen(false)}
                fullWidth
                maxWidth="sm"
            >
                <DialogTitle>Modifier le client</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Nom d'utilisateur"
                        name="username"
                        fullWidth
                        variant="outlined"
                        value={editedClient.username || ''}
                        onChange={handleInputChange}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        margin="dense"
                        label="Email"
                        name="email"
                        fullWidth
                        variant="outlined"
                        value={editedClient.email || ''}
                        onChange={handleInputChange}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        margin="dense"
                        label="Téléphone"
                        name="phone"
                        fullWidth
                        variant="outlined"
                        value={editedClient.phone || ''}
                        onChange={handleInputChange}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setEditDialogOpen(false)}>Annuler</Button>
                    <Button
                        onClick={handleSaveChanges}
                        color="primary"
                        variant="contained"
                        disabled={isLoading}
                    >
                        {isLoading ? <CircularProgress size={24} /> : 'Enregistrer'}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Dialogue de suppression */}
            <Dialog
                open={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
            >
                <DialogTitle>Confirmer la suppression</DialogTitle>
                <DialogContent>
                    <Typography>
                        Êtes-vous sûr de vouloir supprimer le client {selectedClient?.username} ? Cette action est irréversible.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>Annuler</Button>
                    <Button
                        onClick={handleConfirmDelete}
                        color="error"
                        variant="contained"
                        disabled={isLoading}
                    >
                        {isLoading ? <CircularProgress size={24} /> : 'Supprimer'}
                    </Button>
                </DialogActions>
            </Dialog>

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
                        value={newClient.username}
                        onChange={handleNewClientChange}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        margin="dense"
                        label="Email"
                        name="email"
                        fullWidth
                        variant="outlined"
                        value={newClient.email}
                        onChange={handleNewClientChange}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        margin="dense"
                        label="Téléphone"
                        name="phone"
                        fullWidth
                        variant="outlined"
                        value={newClient.phone}
                        onChange={handleNewClientChange}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Mot de passe"
                        name="password"
                        type={passwordVisible ? "text" : "password"}
                        variant="outlined"
                        margin="normal"
                        value={newClient.password}
                        onChange={handleNewClientChange}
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
                        value={newClient.confirmPassword}
                        onChange={handleNewClientChange}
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
                        onClick={handleSaveNewClient}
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
