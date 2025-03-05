import {Box, Button, Container, InputAdornment, Paper, TextField, Typography} from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import LockIcon from "@mui/icons-material/Lock";

const API_CLIENT_SIGNIN = "http://localhost:3000/clients/signin"; // Update to your actual sign-in endpoint

export default function SignIn() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false); // Local state for loading

    // Mutation for signing in the client
    const { mutate, isError, error } = useMutation({
        mutationFn: async (formData: { contact: string; password: string }) => {
            const response = await fetch(API_CLIENT_SIGNIN, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: formData.contact.includes('@') ? formData.contact : null, // Check if it's an email
                    phone: !formData.contact.includes('@') ? formData.contact : null, // Check if it's a phone
                    password: formData.password,
                }),
            });

            if (!response.ok) throw new Error("Invalid email/phone or password");
            return response.json();
        },
        onSuccess: (data) => {
            localStorage.setItem("client", JSON.stringify(data));
            navigate("/client/reservation"); // Redirect to reservation page
        },
        onError: (err: Error) => {
            setIsLoading(false); // Set isLoading to false if there's an error
        },
    });

    const onSubmit = async (formData: any) => {
        if (errors.password) {
            console.log("Password is invalid");
            return;
        }

        setIsLoading(true); // Set loading to true when submitting the form
        mutate(formData); // Call the mutate function to sign in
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
                    {/* Email or Phone field */}
                    <Box mb={2}>
                        <TextField
                            label="Email or Phone"
                            fullWidth
                            {...register("contact", {
                                required: "This field is required",
                                validate: (value) =>
                                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/.test(value) ||
                                    /^[0-9]{8,15}$/.test(value) ||
                                    "Enter a valid email or phone number",
                            })}
                            error={!!errors.contact}
                        />
                    </Box>

                    {/* Password field */}
                    <Box mb={2}>
                        <TextField
                            label="Password"
                            fullWidth
                            type="password"
                            {...register("password", {
                                required: "Password is required",
                                minLength: { value: 6, message: "Must contain at least 6 characters" },
                            })}
                            error={!!errors.password}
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
                        disabled={isLoading} // Disable button while loading
                    >
                        {isLoading ? 'Signing in...' : 'Sign in'}
                    </Button>
                </form>

                {isError && (
                    <Typography variant="body2" color="error" sx={{ mt: 2 }}>
                        {error?.message}
                    </Typography>
                )}

                <Typography variant="body2" sx={{ mt: 2 }}>
                    Don't have an account?{" "}
                    <a href="/client/auth/SignUp" style={{ color: "#1976d2", textDecoration: "none" }}>
                        Sign up
                    </a>
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                    <a href="/client/auth/ResetPassword" style={{ color: "#1976d2", textDecoration: "none" }}>
                        Forgot password?
                    </a>
                </Typography>
            </Paper>
        </Container>
    );
}
