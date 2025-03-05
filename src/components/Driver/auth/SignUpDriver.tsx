import React, { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { Container, TextField, Button, Typography, Box, Paper, InputAdornment } from "@mui/material";
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import {useCreateDriver} from "../../../api";
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';

// Define types for form validation
type FormData = {
    name: string;
    email: string;
    password: string;
    status: string;  // Use string for phone numbers

};

export default function SignUp() {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();
    const { mutate, isError, isSuccess, error } = useCreateDriver();
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const onSubmit = async (data: any) => {
        // Check if we are in the middle of submitting
        if (isSubmitting) return;

        try {
            setIsSubmitting(true); // Track form submission status

            const driverData = {
                ...data,
                role: "driver",
            };

            const response = await fetch("http://localhost:3000/drivers", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(driverData),
            });

            if (response.ok) {
                console.log("Inscription réussie !");
                // Handle successful signup
            } else {
                console.error("Erreur lors de l'inscription");
            }
        } catch (error) {
            console.error("Erreur réseau", error);
        } finally {
            setIsSubmitting(false); // Reset the submitting flag
        }
    };


    // Optional: You could listen to mutation status using lifecycle hooks for automatic state change
    if (isSuccess) {
        setIsLoading(false);
    }

    if (isError) {
        setIsLoading(false);
    }

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Paper elevation={3} sx={{ padding: 3, mt: 3, textAlign: "center" }}>
                <Typography variant="h4" sx={{ mt: 3 }}>Create Driver</Typography>
                <Box mb={2}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Name"
                                variant="outlined"
                                margin="normal"
                                {...register('name', { required: "Name is required" })}
                                error={!!errors.name}
                                helperText={errors.name?.message} // Show error message if present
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
                                label="Status"
                                variant="outlined"
                                margin="normal"
                                {...register('status', { required: "Status is required" })}
                                error={!!errors.status}
                                helperText={errors.status?.message}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <DriveFileRenameOutlineIcon />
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
                                label="Password"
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
                            disabled={isLoading} // Disable button while submitting
                            fullWidth
                            sx={{ mt: 2 }}
                        >
                            {isLoading ? 'Creating...' : 'Sign Up'}
                        </Button>
                    </form>
                    {isError && (
                        <Typography variant="body2" color="error" sx={{ mt: 2 }}>
                            {error?.message}
                        </Typography>
                    )}
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        <a href="/driver/auth/SignIn" style={{ color: "#1976d2", textDecoration: "none" }}>
                            Sign In
                        </a>
                    </Typography>
                </Box>
            </Paper>
        </Container>
    );
}
