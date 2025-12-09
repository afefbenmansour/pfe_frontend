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
import { SubmitHandler, useForm } from "react-hook-form";
import {useCreateAdmin, useCreateClient} from "../../../api";

const theme = createTheme({
    palette: {
        primary: { main: '#1976d2' },
        secondary: { main: '#dc004e' },
        background: { default: '#f5f7fa' },
    },
    shape: { borderRadius: 8 },
});

type FormData = {
    username: string;
    email: string;
    password: string;
    phone: string;
    name: string;
    availablePlaces: number;
    vehicleId: number;
    routeId: number;
    rememberMe: boolean;
};

const SignUpAdmin = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();
    const { mutate, isError, error } = useCreateAdmin();
    const [showPassword, setShowPassword] = useState(false);

    const onSubmit: SubmitHandler<FormData> = async (data) => {
        try {
            mutate({
                username: data.username,
                email: data.email,
                phone: data.phone,
                password: data.password,
                role: "admin",
                availablePlaces: data.availablePlaces,
                vehicleId: data.vehicleId,
                routeId: data.routeId,
            });
            reset();
        } catch (err) {
            console.error("Submission error", err);
        }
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
                        Créer un compte
                    </Typography>

                    <Paper elevation={3} sx={{ p: 3, width: '100%', borderRadius: 2 }}>
                        {isError && (
                            <Alert severity="error" sx={{ mb: 2 }}>
                                {(error as any)?.message || "Une erreur est survenue"}
                            </Alert>
                        )}

                        <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ marginTop: '1rem' }}>
                            <TextField
                                margin="normal"
                                fullWidth
                                label="Nom d'utilisateur"
                                {...register("username", { required: "Nom d'utilisateur requis" })}
                                error={!!errors.username}
                                helperText={errors.username?.message}
                            />

                            <TextField
                                margin="normal"
                                fullWidth
                                label="Email"
                                {...register("email", {
                                    required: "Email requis",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Format d'email invalide"
                                    }
                                })}
                                error={!!errors.email}
                                helperText={errors.email?.message}
                            />

                            <TextField
                                margin="normal"
                                fullWidth
                                label="Téléphone"
                                {...register("phone", { required: "Téléphone requis" })}
                                error={!!errors.phone}
                                helperText={errors.phone?.message}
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
                                helperText={errors.password?.message}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                                {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <TextField
                                margin="normal"
                                fullWidth
                                label="Nom"
                                {...register("name", { required: "Nom requis" })}
                                error={!!errors.name}
                                helperText={errors.name?.message}
                            />






                            <FormControlLabel
                                control={<Checkbox {...register("rememberMe")} color="primary" />}
                                label="Se souvenir de moi"
                            />

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                sx={{ mt: 3, mb: 2, py: 1.5 }}
                            >
                                S’inscrire
                            </Button>
                        </form>

                        <Divider sx={{ my: 2 }}>OU</Divider>

                        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
                            <IconButton sx={{ bgcolor: '#1877f2', color: 'white', '&:hover': { bgcolor: '#166fe5' } }}>
                                <FacebookIcon />
                            </IconButton>
                            <IconButton sx={{ bgcolor: '#db4437', color: 'white', '&:hover': { bgcolor: '#c33d2e' } }}>
                                <GoogleIcon />
                            </IconButton>
                        </Box>
                    </Paper>

                    <Box sx={{ mt: 3, textAlign: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                            Déjà inscrit ?
                            <Link href="/loginPage" variant="body2">
                                Connectez-vous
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

export default SignUpAdmin;
