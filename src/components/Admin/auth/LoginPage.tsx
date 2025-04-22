import React, { useState } from 'react';
import {
    Box,
    Typography,
    TextField,
    Button,
    Paper,
    Avatar,
    CssBaseline,
    Grid,
    Link,
    FormControlLabel,
    Checkbox,
    Container,
    Divider,
    InputAdornment,
    IconButton,
    Alert
} from '@mui/material';
import {
    Lock as LockIcon,
    Visibility as VisibilityIcon,
    VisibilityOff as VisibilityOffIcon,
    Facebook as FacebookIcon,
    Google as GoogleIcon
} from '@mui/icons-material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// Thème personnalisé
const theme = createTheme({
    palette: {
        primary: {
            main: '#1976d2',
        },
        secondary: {
            main: '#dc004e',
        },
        background: {
            default: '#f5f7fa',
        },
    },
    shape: {
        borderRadius: 8,
    },
});

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Ici vous ajouterez votre logique d'authentification
        console.log('Email:', email, 'Password:', password);

        // Exemple de validation simple
        if (!email || !password) {
            setError('Veuillez remplir tous les champs');
            return;
        }

        // Simuler une connexion réussie
        // En pratique, vous feriez une requête à votre API
        // window.location.href = '/dashboard'; // Rediriger après connexion
    };

    return (
        <ThemeProvider theme={theme}>
            <Container component="main" maxWidth="xs">
                <CssBaseline />
                <Box
                    sx={{
                        marginTop: 8,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    <Avatar sx={{ m: 1, bgcolor: 'secondary.main', width: 60, height: 60 }}>
                        <LockIcon fontSize="large" />
                    </Avatar>
                    <Typography component="h1" variant="h5" sx={{ mt: 2, fontWeight: 'bold' }}>
                        Connexion Admin
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 3 }}>
                        Entrez vos identifiants pour accéder au tableau de bord
                    </Typography>

                    <Paper elevation={3} sx={{ p: 3, width: '100%', borderRadius: 2 }}>
                        {error && (
                            <Alert severity="error" sx={{ mb: 2 }}>
                                {error}
                            </Alert>
                        )}

                        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                id="email"
                                label="Adresse Email"
                                name="email"
                                autoComplete="email"
                                autoFocus
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                variant="outlined"
                            />
                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                name="password"
                                label="Mot de passe"
                                type={showPassword ? 'text' : 'password'}
                                id="password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                aria-label="toggle password visibility"
                                                onClick={() => setShowPassword(!showPassword)}
                                                edge="end"
                                            >
                                                {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                            color="primary"
                                        />
                                    }
                                    label="Se souvenir de moi"
                                />
                                <Link href="#" variant="body2">
                                    Mot de passe oublié?
                                </Link>
                            </Box>
                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                sx={{ mt: 3, mb: 2, py: 1.5 }}
                            >
                                Se connecter
                            </Button>

                            <Divider sx={{ my: 2 }}>OU</Divider>

                            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
                                <IconButton
                                    aria-label="Se connecter avec Facebook"
                                    sx={{
                                        bgcolor: '#1877f2',
                                        color: 'white',
                                        '&:hover': { bgcolor: '#166fe5' }
                                    }}
                                >
                                    <FacebookIcon />
                                </IconButton>
                                <IconButton
                                    aria-label="Se connecter avec Google"
                                    sx={{
                                        bgcolor: '#db4437',
                                        color: 'white',
                                        '&:hover': { bgcolor: '#c33d2e' }
                                    }}
                                >
                                    <GoogleIcon />
                                </IconButton>
                            </Box>
                        </Box>
                    </Paper>

                    <Box sx={{ mt: 3, textAlign: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                            Nouveau sur la plateforme?{' '}
                            <Link href="#" variant="body2">
                                Créer un compte
                            </Link>
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{ mt: 5, mb: 4, textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                        © {new Date().getFullYear()} Transport Louage. Tous droits réservés.
                    </Typography>
                </Box>
            </Container>
        </ThemeProvider>
    );
};

export default LoginPage;