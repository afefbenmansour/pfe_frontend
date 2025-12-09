import React, { useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { Container, TextField, Button, Typography, Box, Paper, InputAdornment } from "@mui/material";
import PersonIcon from '@mui/icons-material/Person';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import { useCreateClient } from "../../../api";


type FormData = {
    id:number;
    username: string;
    email: string;
    password: string;
    phone: string;
    name: string;
    availablePlaces:number;
    vehicleId:number;
    routeId:number;

};

export default function SignUp() {
    const { register, handleSubmit, reset, formState: { errors, isValid } } = useForm<FormData>();
    const { mutate,isError,error } = useCreateClient();


    const onSubmit: SubmitHandler<FormData> = async (data) => {
        try {
            mutate({
                // id:data.id,
                username: data.username,
                email: data.email,
                phone: data.phone,
                password: data.password,
                role: "client",
                availablePlaces:data.availablePlaces,
                vehicleId:data.vehicleId,
                routeId:data.routeId,
            });
            reset();
        } catch (err) {
            console.error("Submission error", err);
        }
    };



    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Paper elevation={3} sx={{ padding: 1, mt: 1, textAlign: "center" }}>
                <Typography variant="h4" sx={{ mt: 3 }}>Inscription Client</Typography>
                <Box mb={2}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Nom"
                                variant="outlined"
                                margin="normal"
                                {...register('name', { required: "Name is required" })}
                                error={!!errors.name}
                                helperText={errors.name?.message}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <PersonIcon />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Box>
                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Username"
                                variant="outlined"
                                margin="normal"
                                {...register('username', { required: "Username is required" })}
                                error={!!errors.username}
                                helperText={errors.username?.message}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <PersonIcon />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Box>
                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Téléphone"
                                variant="outlined"
                                margin="normal"
                                {...register('phone', { required: "Phone is required" })}
                                error={!!errors.phone}
                                helperText={errors.phone?.message}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <PhoneAndroidIcon />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Box>
                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Email"
                                variant="outlined"
                                margin="normal"
                                {...register('email', {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/,
                                        message: "Invalid email address"
                                    }
                                })}
                                error={!!errors.email}
                                helperText={errors.email?.message}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <EmailIcon />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Box>
                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Mot de passe"
                                type="password"
                                variant="outlined"
                                margin="normal"
                                {...register('password', { required: "Password is required" })}
                                error={!!errors.password}
                                helperText={errors.password?.message}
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
                            variant="contained"
                            color="primary"
                            type="submit"
                            // disabled={isValid}
                            fullWidth
                            sx={{ mt: 2 }}
                        >
                            {isValid ? 'Creating...' : 'Créer'}
                        </Button>
                    </form>
                    {isError && (
                        <Typography variant="body2" color="error" sx={{ mt: 2 }}>
                            {error?.message}
                        </Typography>
                    )}
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        <a href="/client/auth/SignIn" style={{ color: "#1976d2", textDecoration: "none" }}>
                            Connecter
                        </a>
                    </Typography>
                </Box>
            </Paper>
        </Container>
    );
}