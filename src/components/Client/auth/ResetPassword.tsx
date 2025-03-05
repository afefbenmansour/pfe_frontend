import { Box, Button, Container, Paper, TextField, Typography, InputAdornment } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import MailOutlineIcon from "@mui/icons-material/MailOutline";

export default function ResetPassword() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();

    const onSubmit = (data: any) => {
        console.log("Reset password data:", data);
        // Simulate API call for password reset
        alert("Un email de réinitialisation a été envoyé.");
        navigate("/client/auth/SignIn");
    };

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ padding: 4, mt: 5, textAlign: "center" }}>
                <Typography variant="h4" gutterBottom>
                    Réinitialiser le mot de passe
                </Typography>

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
                            {...register("email", {
                                required: "L'email est requis",
                                pattern: {
                                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                                    message: "Entrez un email valide"
                                }
                            })}
                            error={!!errors.email}
                            // helperText={errors.email?.message}
                        />
                    </Box>

                    <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
                        Envoyer le lien de réinitialisation
                    </Button>
                </form>

                <Typography variant="body2" sx={{ mt: 2 }}>
                    <a href="/client/auth/SignIn" style={{ color: "#1976d2", textDecoration: "none" }}>
                        Retour à la connexion
                    </a>
                </Typography>
            </Paper>
        </Container>
    );
}
