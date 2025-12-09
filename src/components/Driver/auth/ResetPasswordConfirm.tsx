import { Box, Button, Container, Paper, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";

export default function ResetPasswordConfirm() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const token = searchParams.get("token");

    if (!token) {
        return <Typography color="error">Lien de réinitialisation invalide.</Typography>;
    }

    const onSubmit = async (data: any) => {
        setLoading(true);
        setErrorMessage("");

        try {
            const response = await fetch("http://localhost:3000/driver/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token, newPassword: data.password })
            });

            if (!response.ok) {
                throw new Error("Impossible de réinitialiser le mot de passe.");
            }

            alert("Votre mot de passe a été mis à jour.");
            navigate("/driver/auth/SignIn");
        } catch (error: any) {
            setErrorMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ padding: 4, mt: 5, textAlign: "center" }}>
                <Typography variant="h4" gutterBottom>
                    Nouveau mot de passe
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
                            {...register("password", {
                                required: "Le mot de passe est requis",
                                minLength: { value: 6, message: "Doit contenir au moins 6 caractères" }
                            })}
                            error={!!errors.password}
                            // helperText={errors.password?.message}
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
                        {loading ? "Mise à jour..." : "Réinitialiser le mot de passe"}
                    </Button>
                </form>
            </Paper>
        </Container>
    );
}
