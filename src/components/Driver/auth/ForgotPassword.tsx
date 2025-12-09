import { Box, Button, Container, Paper, TextField, Typography, InputAdornment } from "@mui/material";
import { useForm } from "react-hook-form";
import { useState } from "react";
import MailOutlineIcon from "@mui/icons-material/MailOutline";

export default function ForgotPassword() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const onSubmit = async (data: any) => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:3000/drivers/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contact: data.contact }),
            });

            if (!response.ok) {
                throw new Error('Échec de l’envoi du lien de réinitialisation.');
            }

            alert("Un lien de réinitialisation a été envoyé à votre email.");
        } catch (error) {
            console.error(error);
            setErrorMessage("Échec de l’envoi du lien de réinitialisation.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ padding: 4, mt: 5, textAlign: "center" }}>
                <Typography variant="h4" gutterBottom>
                    Oublié votre mot de passe ?
                </Typography>

                {errorMessage && (
                    <Typography color="error" sx={{ mb: 2 }}>
                        {errorMessage}
                    </Typography>
                )}

                <form onSubmit={handleSubmit(onSubmit)}>
                    <Box mb={2}>
                        <TextField
                            label="Email"
                            fullWidth
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <MailOutlineIcon />
                                    </InputAdornment>
                                )
                            }}
                            {...register("contact", {
                                required: "L'email est requis",
                                pattern: {
                                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                                    message: "Entrez un email valide",
                                }
                            })}
                            error={!!errors.contact}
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
                        {loading ? "Envoi en cours..." : "Envoyer le lien de réinitialisation"}
                    </Button>
                </form>
            </Paper>
        </Container>
    );
}
