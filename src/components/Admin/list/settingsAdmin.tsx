import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Paper,
    Avatar,
    Button,
    TextField,
    Divider,
    Switch,
    FormControlLabel,
    Tabs,
    Tab,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Select,
    MenuItem,
    InputLabel,
    FormControl,
    Snackbar,
    Alert,
    CircularProgress
} from '@mui/material';
import {
    Person as PersonIcon,
    Lock as LockIcon,
    Notifications as NotificationsIcon,
    Language as LanguageIcon,
    Palette as PaletteIcon,
    Delete as DeleteIcon,
    Logout as LogoutIcon,
    Save as SaveIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const SettingsPage = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    // État du formulaire
    const [formData, setFormData] = useState({
        name: 'Admin User',
        email: 'admin@transport.com',
        phone: '+212 6 12 34 56 78',
        language: 'fr',
        theme: 'light',
        notifications: true,
        twoFactorAuth: false
    });

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSwitchChange = (name: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [name]: e.target.checked }));
    };

    const handleSelectChange = (name: string) => (e: any) => {
        setFormData(prev => ({ ...prev, [name]: e.target.value }));
    };

    const handleSave = () => {
        setIsLoading(true);
        // Simuler une requête API
        setTimeout(() => {
            setIsLoading(false);
            showSnackbar('Paramètres sauvegardés avec succès', 'success');
        }, 1500);
    };

    const handleDeleteAccount = () => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.')) {
            setIsLoading(true);
            // Simuler une suppression de compte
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

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Typography variant="h4" gutterBottom>
                Paramètres
            </Typography>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable">
                    <Tab label="Profil" icon={<PersonIcon />} iconPosition="start" />
                    <Tab label="Sécurité" icon={<LockIcon />} iconPosition="start" />
                    {/*<Tab label="Notifications" icon={<NotificationsIcon />} iconPosition="start" />*/}
                    {/*<Tab label="Préférences" icon={<PaletteIcon />} iconPosition="start" />*/}
                    {/*<Tab label="Langue" icon={<LanguageIcon />} iconPosition="start" />*/}
                </Tabs>
            </Paper>

            <Paper sx={{ p: 3 }}>
                {/* Onglet Profil */}
                {activeTab === 0 && (
                    <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                            <Avatar sx={{ width: 80, height: 80, mr: 3 }}>A</Avatar>
                            <Box>
                                <Button variant="contained" sx={{ mr: 2 }}>Changer la photo</Button>
                                <Button variant="outlined">Supprimer</Button>
                            </Box>
                        </Box>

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

                {/* Onglet Sécurité */}
                {activeTab === 1 && (
                    <Box>
                        <List>
                            <ListItem>
                                <ListItemIcon>
                                    <LockIcon color="primary" />
                                </ListItemIcon>
                                <ListItemText
                                    primary="Authentification à deux facteurs"
                                    secondary="Ajoutez une couche de sécurité supplémentaire à votre compte"
                                />
                                <Switch
                                    checked={formData.twoFactorAuth}
                                    onChange={handleSwitchChange('twoFactorAuth')}
                                />
                            </ListItem>

                            <Divider component="li" sx={{ my: 1 }} />

                            <ListItem>
                                <ListItemText
                                    primary="Changer le mot de passe"
                                    secondary="Définissez un nouveau mot de passe fort"
                                />
                                <Button variant="outlined">Modifier</Button>
                            </ListItem>

                            <Divider component="li" sx={{ my: 1 }} />

                            <ListItem>
                                <ListItemText
                                    primary="Sessions actives"
                                    secondary="Gérez les appareils connectés à votre compte"
                                />
                                <Button variant="outlined">Voir les sessions</Button>
                            </ListItem>
                        </List>
                    </Box>
                )}

                {/* Onglet Notifications */}
                {activeTab === 2 && (
                    <Box>
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={formData.notifications}
                                    onChange={handleSwitchChange('notifications')}
                                />
                            }
                            label="Activer les notifications"
                            sx={{ mb: 2 }}
                        />

                        <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>
                            Préférences de notification
                        </Typography>

                        <List>
                            <ListItem>
                                <ListItemText
                                    primary="Notifications par email"
                                    secondary="Recevoir des notifications importantes par email"
                                />
                                <Switch checked={formData.notifications} />
                            </ListItem>

                            <ListItem>
                                <ListItemText
                                    primary="Notifications push"
                                    secondary="Recevoir des notifications sur cet appareil"
                                />
                                <Switch checked={formData.notifications} />
                            </ListItem>

                            <ListItem>
                                <ListItemText
                                    primary="Notifications SMS"
                                    secondary="Recevoir des alertes importantes par SMS"
                                />
                                <Switch checked={formData.notifications} />
                            </ListItem>
                        </List>
                    </Box>
                )}

                {/* Onglet Préférences */}
                {activeTab === 3 && (
                    <Box>
                        <FormControl fullWidth sx={{ mb: 3 }}>
                            <InputLabel>Thème</InputLabel>
                            <Select
                                value={formData.theme}
                                label="Thème"
                                onChange={handleSelectChange('theme')}
                            >
                                <MenuItem value="light">Clair</MenuItem>
                                <MenuItem value="dark">Sombre</MenuItem>
                                <MenuItem value="system">Système</MenuItem>
                            </Select>
                        </FormControl>

                        <Typography variant="subtitle1" gutterBottom>
                            Personnalisation
                        </Typography>

                        <List>
                            <ListItem>
                                <ListItemText
                                    primary="Densité de l'interface"
                                    secondary="Ajustez l'espacement des éléments"
                                />
                                <Select
                                    value="normal"
                                    size="small"
                                    sx={{ minWidth: 120 }}
                                >
                                    <MenuItem value="compact">Compact</MenuItem>
                                    <MenuItem value="normal">Normal</MenuItem>
                                    <MenuItem value="comfortable">Confortable</MenuItem>
                                </Select>
                            </ListItem>
                        </List>
                    </Box>
                )}

                {/* Onglet Langue */}
                {activeTab === 4 && (
                    <Box>
                        <FormControl fullWidth sx={{ mb: 3 }}>
                            <InputLabel>Langue</InputLabel>
                            <Select
                                value={formData.language}
                                label="Langue"
                                onChange={handleSelectChange('language')}
                            >
                                <MenuItem value="fr">Français</MenuItem>
                                <MenuItem value="en">English</MenuItem>
                                <MenuItem value="ar">العربية</MenuItem>
                            </Select>
                        </FormControl>

                        <Typography variant="body2" color="text.secondary">
                            La traduction de certaines parties de l'application peut ne pas être complète.
                        </Typography>
                    </Box>
                )}
            </Paper>

            {/* Section Actions critiques */}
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
                    <Box sx={{ flex: 1, minWidth: 200 }}>
                        <Button
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteIcon />}
                            fullWidth
                            onClick={handleDeleteAccount}
                            sx={{ py: 2 }}
                        >
                            Supprimer le compte
                        </Button>
                    </Box>
                </Box>
            </Paper>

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