import { Box, Button, Container, InputAdornment, Paper, TextField, Typography, CircularProgress } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import LockIcon from "@mui/icons-material/Lock";
import AddIcCallIcon from '@mui/icons-material/AddIcCall';
import EmailIcon from '@mui/icons-material/Email';
import { useAuth } from "../../../context/AuthContext";

const API_CLIENT_SIGNIN = "http://localhost:3000/clients/signin";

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

export default function SignIn() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const { mutate, isError, error } = useMutation({
        mutationFn: async (formData: { contact: string; password: string }) => {
            const response = await fetch(API_CLIENT_SIGNIN, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Email/phone or password incorrect");
            }

            return await response.json() as SignInResponse;
        },
        onSuccess: (data) => {
            const { token, client } = data;

            if (!token || !client?.id) {
                throw new Error("Incomplete authentication response");
            }

            login(token, {
                id: client.id,
                username: client.username,
                name: client.name,
                email: client.email,
                phone: client.phone || '',
                vehicleId : 0,
                // vehicle : {id:0},
                availablePlaces: client.availablePlaces || 0,
                routeId: client.routeId || 0,
                profilePhoto: client.profilePhoto || '',
                role: "client"
            });

            setTimeout(() => {
                navigate("/reservation");
            }, 300);
        },
        onError: (error) => {
            setIsLoading(false);
            console.error("Login error:", error);
        },
    });
    //
    const onSubmit = (formData: any) => {
        setIsLoading(true);
        mutate(formData);
    };
    // const onSubmit = handleSubmit(async (data) => {
    //     await login({
    //         username: data.username,
    //         password: data.password,
    //     },);
    // });


    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ padding: 4, mt: 5, textAlign: "center" }}>
                <img
                    width="40%"
                    src="https://previews.123rf.com/images/vitechek/vitechek1912/vitechek191200200/137940092-connexion-de-l-utilisateur-ou-ic%C3%B4ne-d-authentification-symbole-de-la-personne-humaine-vecteur.jpg"
                    alt="Sign-in Icon"
                    loading="lazy"
                />

                <form onSubmit={handleSubmit(onSubmit)}>
                    {/* Champ Email ou Téléphone */}
                    <Box mb={2}>
                        <TextField
                            label="Email ou Téléphone"
                            fullWidth
                            {...register("contact", {
                                required: "Ce champ est requis",
                                validate: (value) =>
                                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/.test(value) ||
                                    /^[0-9]{8,15}$/.test(value) ||
                                    "Entrez un email ou un numéro de téléphone valide",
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

                    {/* Champ Mot de passe */}
                    <Box mb={2}>
                        <TextField
                            label="Mot de passe"
                            fullWidth
                            type="password"
                            {...register("password", {
                                required: "Le mot de passe est requis",
                                minLength: { value: 6, message: "Le mot de passe doit contenir au moins 6 caractères" },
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

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mt: 2 }}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <CircularProgress size={24} sx={{ color: "white" }} />
                        ) : (
                            "Se connecter"
                        )}
                    </Button>
                </form>

                {isError && (
                    <Typography variant="body2" color="error" sx={{ mt: 2 }}>
                        {error?.message}
                    </Typography>
                )}

                <Typography variant="body2" sx={{ mt: 2 }}>
                    Vous n'avez pas de compte ?{" "}
                    <a href="/client/auth/SignUp" style={{ color: "#1976d2", textDecoration: "none" }}>
                        S'inscrire
                    </a>
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                    <a href="/client/auth/forgotPassword" style={{ color: "#1976d2", textDecoration: "none" }}>
                        Mot de passe oublié ?
                    </a>
                </Typography>
            </Paper>
        </Container>
    );
}
