import { Box, Button, Container, InputAdornment, Paper, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import LockIcon from '@mui/icons-material/Lock';
import EmailIcon from "@mui/icons-material/Email";
import AddIcCallIcon from "@mui/icons-material/AddIcCall";
import {useAuth} from "../../../context/AuthContext";

const API_DRIVER_SIGNIN = "http://localhost:3000/drivers/signIn";

// export default function SignInDriver() {
//     const { register, handleSubmit, formState: { errors } } = useForm();
//     const navigate = useNavigate();
//     const [isLoading, setIsLoading] = useState(false);
//
//     const { mutate, isError, error } = useMutation({
//         mutationFn: async (formData: { contact: string; password: string }) => {
//             const response = await fetch(API_DRIVER_SIGNIN, {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(formData),
//             });
//
//             if (!response.ok) throw new Error("Email/téléphone ou mot de passe incorrect");
//             return response.json();
//         },
//         onSuccess: (data) => {
//             localStorage.setItem("driver", JSON.stringify(data));
//             navigate("/driver/auth/home");
//         },
//         onError: () => {
//             setIsLoading(false);
//         },
//     });
export default function SignInDriver() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { login } = useAuth(); // Utilisez le hook useAuth
    const [isLoading, setIsLoading] = useState(false);
    const { mutate, isError, error } = useMutation({
        mutationFn: async (formData: { contact: string; password: string }) => {
            const response = await fetch(API_DRIVER_SIGNIN, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw new Error("Email/téléphone ou mot de passe incorrect");
            return response.json();
        },
        onSuccess: (data) => {

            const token = data.token || data.accessToken || data.jwt;
            const driverInfo = data.driver || data.user || data;

            if (!token) {
                console.error("Token manquant dans la réponse:", data);
                throw new Error("Erreur d'authentification: token manquant");
            }

            if (!driverInfo?.id) {
                console.error("Données utilisateur manquantes:", data);
                throw new Error("Erreur d'authentification: données utilisateur incomplètes");
            }

            login(token, {
                id: driverInfo.id,
                name: driverInfo.name || driverInfo.username || 'Conducteur',
                email: driverInfo.email || '',
                vehicleNumber: driverInfo.vehicleNumber || driverInfo.vehicle?.plate || '',
                phone: driverInfo.phone || '',
                availableSeats: driverInfo.availableSeats || driverInfo.seats || 0,
                routeId: driverInfo.routeId || null,
                profilePhoto: driverInfo.profilePhoto || driverInfo.avatar || '',
                role: "driver"
            });

            navigate("/driver/auth/home");
        },
        onError: (error) => {
            setIsLoading(false);
            console.error("Erreur de connexion:", error);
        },
    });
    // const { mutate, isError, error } = useMutation({
    //     mutationFn: async (formData: { contact: string; password: string }) => {
    //         const response = await fetch(API_DRIVER_SIGNIN, {
    //             method: "POST",
    //             headers: { "Content-Type": "application/json" },
    //             body: JSON.stringify(formData),
    //         });
    //
    //         if (!response.ok) throw new Error("Email/téléphone ou mot de passe incorrect");
    //         return response.json();
    //     },
    //     onSuccess: (data) => {
    //         // Utilisez la méthode login du contexte d'authentification
    //         login(data.token, {
    //             id: data.driver.id,
    //             name: data.driver.name,
    //             email: data.driver.email,
    //             vehicleNumber: data.driver.vehicleNumber,
    //             phone: data.driver.phone,
    //             availableSeats: data.driver.availableSeats,
    //             routeId: data.driver.routeId,
    //             profilePhoto: data.driver.profilePhoto,
    //             role: "driver"
    //         });
    //         navigate("/driver/auth/home");
    //     },
    //     onError: () => {
    //         setIsLoading(false);
    //     },
    // });

    const onSubmit = (formData: any) => {
        setIsLoading(true);
        mutate(formData);
    };

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ padding: 4, mt: 5, textAlign: "center" }}>
                <img
                    width="40%"
                    height="auto"
                    src="https://previews.123rf.com/images/vitechek/vitechek1912/vitechek191200200/137940092-connexion-de-l-utilisateur-ou-ic%C3%B4ne-d-authentification-symbole-de-la-personne-humaine-vecteur.jpg"
                    alt="Sign-in Icon"
                    loading="lazy"
                />

                <form onSubmit={handleSubmit(onSubmit)}>
                    {/* Email ou Téléphone */}
                    <Box mb={2}>
                        <TextField
                            label="Email ou Téléphone"
                            fullWidth
                            {...register("contact", {
                                required: "Ce champ est requis",
                                validate: (value) =>
                                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/.test(value) ||
                                    /^[0-9]{8,15}$/.test(value) ||
                                    "Veuillez entrer un email ou un téléphone valide",
                            })}
                            error={!!errors.contact}
                            // helperText={errors.contact?.message}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <EmailIcon /> / <AddIcCallIcon />
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Box>

                    {/* Mot de passe */}
                    <Box mb={2}>
                        <TextField
                            label="Mot de passe"
                            fullWidth
                            type="password"
                            {...register("password", {
                                required: "Le mot de passe est requis",
                                minLength: { value: 6, message: "Au moins 8 caractères" },
                            })}
                            error={!!errors.password}
                            // helperText={errors.password?.message}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <LockIcon />
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Box>

                    {/* Bouton de connexion */}
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mt: 2 }}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Connexion en cours...' : 'Se connecter'}
                    </Button>
                </form>

                {/* Affichage des erreurs d'authentification */}
                {isError && (
                    <Typography variant="body2" color="error" sx={{ mt: 2 }}>
                        {error?.message}
                    </Typography>
                )}


                <Typography variant="body2" sx={{ mt: 2 }}>
                    Pas encore de compte ?{" "}
                    <a href="/driver/auth/SignUp" style={{ color: "#1976d2", textDecoration: "none" }}>
                        Inscrivez-vous
                    </a>
                </Typography>


                <Typography variant="body2" sx={{ mt: 1 }}>
                    <a href="/driver/auth/ResetPassword" style={{ color: "#1976d2", textDecoration: "none" }}>
                        Mot de passe oublié ?
                    </a>
                </Typography>
            </Paper>
        </Container>
    );
}
