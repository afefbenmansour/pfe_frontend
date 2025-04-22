import { Box, Button, Container, Paper, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

export default function ResetPassword() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const token = new URLSearchParams(location.search).get('token'); // Récupère le token depuis l'URL

    const onSubmit = async (data: any) => {
        if (!token) {
            setErrorMessage("Token non valide.");
            return;
        }

        try {
            setLoading(true);
            const response = await fetch('http://localhost:3000/clients/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    token: token,
                    newPassword: data.newPassword,
                }),
            });

            if (!response.ok) {
                throw new Error('Échec de la réinitialisation du mot de passe.');
            }

            alert("Mot de passe réinitialisé avec succès.");
            navigate("/client/auth/SignIn");
        } catch (error) {
            setErrorMessage( "Une erreur est survenue.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ padding: 4, mt: 5, textAlign: "center" }}>
                <Typography variant="h4" gutterBottom>
                    Réinitialiser le mot de passe
                </Typography>

                {errorMessage && (
                    <Typography color="error" sx={{ mb: 2 }}>
                        {errorMessage}
                    </Typography>
                )}

                <form onSubmit={handleSubmit(onSubmit)}>
                    <Box mb={2}>
                        <TextField
                            label="Nouveau mot de passe"
                            type="password"
                            fullWidth
                            {...register("newPassword", {
                                required: "Le nouveau mot de passe est requis",
                                minLength: {
                                    value: 6,
                                    message: "Le mot de passe doit contenir au moins 6 caractères",
                                },
                            })}
                            error={!!errors.newPassword}
                            // helperText={errors.newPassword?.message}
                        />
                    </Box>

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mt: 2 }}
                        disabled={loading}
                    >
                        {loading ? "Réinitialisation en cours..." : "Réinitialiser le mot de passe"}
                    </Button>
                </form>
            </Paper>
        </Container>
    );
}
