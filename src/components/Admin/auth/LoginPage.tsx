import React, { useState } from 'react';
import {
    Box,
    Typography,
    TextField,
    Button,
    Paper,
    Avatar,
    CssBaseline,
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
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useMutation } from "@tanstack/react-query";

const theme = createTheme({
    palette: {
        primary: { main: '#1976d2' },
        secondary: { main: '#dc004e' },
        background: { default: '#f5f7fa' },
    },
    shape: { borderRadius: 8 },
});

const API_ADMIN_SIGNIN = "http://localhost:3000/admin/signin";

interface SignInResponse {
    token: string;
    client: {
        id: number;
        username: string;
        name: string;
        email: string;
        phone: string;
        vehicleNumber: number;
        availablePlaces: number;
        routeId: number;
        profilePhoto: string;
        role: "client";
    };
}

const LoginPage = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { login } = useAuth();
    const [showPassword, setShowPassword] = useState(false);

    const { mutate, isError, error } = useMutation({
        mutationFn: async (formData: { contact: string; password: string }) => {
            const response = await fetch("http://localhost:3000/admin/signin", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Email/phone ou mot de passe incorrect");
            }

            return await response.json() as SignInResponse;
        },
        onSuccess: (data) => {
            // const { token, client } = data;
            //
            // if (!token || !client?.id) {
            //     throw new Error("Réponse d'authentification incomplète");
            // }

            // login(token, {
            //     id: client.id,
            //     username: client.username,
            //     name: client.name,
            //     email: client.email,
            //     phone: client.phone || '',
            //     vehicleId : 0,
            //     // vehicle:{id:0},
            //     availablePlaces: client.availablePlaces || 0,
            //     routeId: client.routeId || 0,
            //     profilePhoto: client.profilePhoto || '',
            //     role: "client"
            // });

            navigate("/home");
        },
    });

    const onSubmit = (data: any) => {
        mutate(data);
    };

    return (
        <ThemeProvider theme={theme}>
            <Container component="main" maxWidth="xs">
                <CssBaseline />
                <Box sx={{ marginTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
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
                        {isError && (
                            <Alert severity="error" sx={{ mb: 2 }}>
                                {(error as Error).message}
                            </Alert>
                        )}

                        <form onSubmit={handleSubmit(onSubmit)} noValidate>
                            <TextField
                                margin="normal"
                                fullWidth
                                label="Email ou Téléphone"
                                {...register("contact", { required: "Champ requis" })}
                                error={!!errors.contact}

                            />

                            <TextField
                                margin="normal"
                                fullWidth
                                label="Mot de passe"
                                type={showPassword ? 'text' : 'password'}
                                {...register("password", {
                                    required: "Mot de passe requis",
                                    minLength: { value: 6, message: "Minimum 6 caractères" }
                                })}
                                error={!!errors.password}

                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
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
                                    control={<Checkbox {...register("rememberMe")} color="primary" />}
                                    label="Se souvenir de moi"
                                />
                                <Link href="#" variant="body2">
                                    Mot de passe oublié ?
                                </Link>
                            </Box>

                            <Button
                                // type="submit"
                                fullWidth
                                variant="contained"
                                sx={{ mt: 3, mb: 2, py: 1.5 }}
                                // disabled={isLoading}
                                onClick={() => navigate("/home")}
                            >
                                Se connecter
                            </Button>

                            <Divider sx={{ my: 2 }}>OU</Divider>

                            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
                                <IconButton sx={{ bgcolor: '#1877f2', color: 'white', '&:hover': { bgcolor: '#166fe5' } }}>
                                    <FacebookIcon />
                                </IconButton>
                                <IconButton sx={{ bgcolor: '#db4437', color: 'white', '&:hover': { bgcolor: '#c33d2e' } }}>
                                    <GoogleIcon />
                                </IconButton>
                            </Box>
                        </form>
                    </Paper>

                    <Box sx={{ mt: 3, textAlign: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                            Nouveau sur la plateforme ?{' '}
                            <Link href="/signup" variant="body2">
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
