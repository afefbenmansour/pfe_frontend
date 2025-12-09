import React, { useState, useEffect } from 'react';
import {
    Box,
    Container,
    Typography,
    Paper,
    Avatar,
    Button,
    TextField,
    Divider,
    Snackbar,
    Alert,
    CircularProgress,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Tabs,
    Tab
} from '@mui/material';
import {
    Person as PersonIcon,
    Lock as LockIcon,
    Delete as DeleteIcon,
    Logout as LogoutIcon,
    Save as SaveIcon
} from '@mui/icons-material';
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate } from 'react-router-dom';
import { useAdmins, useChangeAdminPassword } from "../../../api";

const SettingsPage = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
    const [passwords, setPasswords] = useState({
        current: '',
        new: '',
        confirm: ''
    });

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: ''
    });

    const { data: admins = [] } = useAdmins();
    const { mutate: changePassword } = useChangeAdminPassword();

    useEffect(() => {
        if (admins.length > 0) {
            const admin = admins[0];
            setFormData({
                name: admin.username || '',
                email: admin.email || '',
                phone: admin.phone || ''
            });
        }
    }, [admins]);

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePasswordFieldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPasswords(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            showSnackbar('Paramètres sauvegardés avec succès', 'success');

        }, 1500);
    };

    const handleDeleteAccount = () => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.')) {
            setIsLoading(true);
            setTimeout(() => {
                setIsLoading(false);
                showSnackbar('Compte supprimé avec succès', 'success');
                navigate('/loginPage');
            }, 2000);
        }
    };

    const handleLogout = () => {
        navigate('/loginPage');
    };

    const showSnackbar = (message: string, severity: 'success' | 'error') => {
        setSnackbarMessage(message);
        setSnackbarSeverity(severity);
        setSnackbarOpen(true);
    };

    const handleCloseSnackbar = () => {
        setSnackbarOpen(false);
    };

    const openPasswordDialog = () => setPasswordDialogOpen(true);
    const closePasswordDialog = () => {
        setPasswords({ current: '', new: '', confirm: '' });
        setPasswordDialogOpen(false);
    };

    const handlePasswordSubmit = () => {
        if (!passwords.current || !passwords.new || !passwords.confirm) {
            showSnackbar("Veuillez remplir tous les champs", "error");
            return;
        }
        if (passwords.new !== passwords.confirm) {
            showSnackbar("Les nouveaux mots de passe ne correspondent pas", "error");
            return;
        }

        changePassword(
            {
                adminId: "admin-id",
                currentPassword: passwords.current,
                newPassword: passwords.new
            },
            {
                onSuccess: () => {
                    showSnackbar("Mot de passe changé avec succès", "success");
                    closePasswordDialog();
                    navigate('/loginPage');
                },
                onError: (error: any) => {
                    showSnackbar(error.message || "Erreur lors du changement de mot de passe", "error");
                }
            },

        );
        navigate('/loginPage');
    };

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Typography variant="h4" gutterBottom>
                Paramètres
            </Typography>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable">
                    <Tab label="Profil" icon={<PersonIcon />} iconPosition="start" />
                    {/*<Tab label="Sécurité" icon={<LockIcon />} iconPosition="start" />*/}
                </Tabs>
            </Paper>

            <Paper sx={{ p: 3 }}>
                {activeTab === 0 && (
                    <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                            <Avatar sx={{ width: 80, height: 80, mr: 3 }}>
                                {admins[0]?.username?.charAt(0).toUpperCase() || 'A'}
                            </Avatar>
                            <Box>
                                <Typography variant="h6">{admins[0]?.username || 'Administrateur'}</Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {admins[0]?.email || ''}
                                </Typography>
                            </Box>
                        </Box>

                        {/*<Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>*/}
                        {/*    <Avatar sx={{ width: 80, height: 80, mr: 3 }}>A</Avatar>*/}
                        {/*    <Typography variant="h4" gutterBottom>{admins[0]?.username}</Typography>*/}
                        {/*</Box>*/}

                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                            <Box sx={{ flex: 1, minWidth: 300 }}>
                                <TextField
                                    fullWidth
                                    label="Nom complet"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    margin="normal"
                                />
                            </Box>
                            <Box sx={{ flex: 1, minWidth: 300 }}>
                                <TextField
                                    fullWidth
                                    label="Email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    margin="normal"
                                    type="email"
                                />
                            </Box>
                            <Box sx={{ flex: 1, minWidth: 300 }}>
                                <TextField
                                    fullWidth
                                    label="Téléphone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    margin="normal"
                                />
                            </Box>
                        </Box>

                        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                            <Button
                                variant="contained"
                                startIcon={isLoading ? <CircularProgress size={20} /> : <SaveIcon />}
                                onClick={handleSave}
                                disabled={isLoading}
                            >
                                Sauvegarder
                            </Button>
                        </Box>
                    </Box>
                )}

                {activeTab === 1 && (
                    <Box>
                        <Divider sx={{ my: 2 }} />
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box>
                                <Typography variant="subtitle1">Changer le mot de passe</Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Définissez un nouveau mot de passe fort
                                </Typography>
                            </Box>
                            <Button variant="outlined" onClick={openPasswordDialog}>
                                Modifier
                            </Button>
                        </Box>
                        <Divider sx={{ my: 2 }} />
                    </Box>
                )}
            </Paper>

            <Paper sx={{ p: 3, mt: 3, borderLeft: '4px solid #f44336' }}>
                <Typography variant="h6" color="error" gutterBottom>
                    Zone critique
                </Typography>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                    <Box sx={{ flex: 1, minWidth: 200 }}>
                        <Button
                            variant="outlined"
                            color="error"
                            startIcon={<LogoutIcon />}
                            fullWidth
                            onClick={handleLogout}
                            sx={{ py: 2 }}
                        >
                            Déconnexion
                        </Button>
                    </Box>
                    {/*<Box sx={{ flex: 1, minWidth: 200 }}>*/}
                    {/*    <Button*/}
                    {/*        variant="outlined"*/}
                    {/*        color="error"*/}
                    {/*        startIcon={<DeleteIcon />}*/}
                    {/*        fullWidth*/}
                    {/*        onClick={handleDeleteAccount}*/}
                    {/*        sx={{ py: 2 }}*/}
                    {/*    >*/}
                    {/*        Supprimer le compte*/}
                    {/*    </Button>*/}
                    {/*</Box>*/}
                </Box>
            </Paper>

            <Dialog open={passwordDialogOpen} onClose={closePasswordDialog} fullWidth maxWidth="sm">
                <DialogTitle>
                    Changer le mot de passe
                    <IconButton
                        aria-label="close"
                        onClick={closePasswordDialog}
                        sx={{ position: 'absolute', right: 8, top: 8 }}
                    >
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>
                <DialogContent dividers>
                    <TextField
                        fullWidth
                        label="Mot de passe actuel"
                        name="current"
                        type="password"
                        margin="normal"
                        value={passwords.current}
                        onChange={handlePasswordFieldChange}
                    />
                    <TextField
                        fullWidth
                        label="Nouveau mot de passe"
                        name="new"
                        type="password"
                        margin="normal"
                        value={passwords.new}
                        onChange={handlePasswordFieldChange}
                    />
                    <TextField
                        fullWidth
                        label="Confirmer le nouveau mot de passe"
                        name="confirm"
                        type="password"
                        margin="normal"
                        value={passwords.confirm}
                        onChange={handlePasswordFieldChange}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={closePasswordDialog}>Annuler</Button>
                    <Button variant="contained" onClick={handlePasswordSubmit}>
                        Sauvegarder
                    </Button>
                </DialogActions>
            </Dialog>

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
        </Container>
    );
};

export default SettingsPage;
