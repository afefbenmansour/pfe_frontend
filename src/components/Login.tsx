import React from "react";


import PersonPinIcon from "@mui/icons-material/PersonPin";
import { useNavigate } from "react-router-dom";
import {Box, Button, Container, Paper, Typography} from "@mui/material";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar"; // Using useNavigate


const Login: React.FC = () => {
    const navigate = useNavigate();

    const handleClientClick = () => {
        navigate("client/auth/SignIn");
    };

    const handleDriverClick = () => {
        navigate("driver/auth/SignIn");
    };

    return (
        <Container
            maxWidth="sm"
            sx={{
                backgroundImage: 'url("/assets/images/voiture-louage.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: 2,
            }}
        >
            <Paper elevation={3} sx={{ padding: 4, textAlign: "center", backgroundColor: 'rgba(255, 255, 255, 0.7)' }}>

                {/*<AirportShuttleIcon sx={{ md: 'flex', mr: 5 }} />*/}

                <Typography variant="h4" gutterBottom>

                    Bienvenue au service Louage
                </Typography>

                <Typography variant="h6" mb={3}>
                    Choisissez votre rôle pour commencer :
                </Typography>

                <Box display="flex" justifyContent="space-around" alignItems="center" sx={{ mt: 4 }}>
                    {/* Client Button */}
                    <Button
                        variant="contained"
                        color="primary"
                        sx={{
                            padding: "16px 32px",
                            fontSize: "16px",
                            borderRadius: "10px",
                            width: "45%",
                            textTransform: "none",
                            boxShadow: 3,
                            "&:hover": {
                                backgroundColor: "#1976d2",
                                transform: "scale(1.05)",
                                transition: "0.3s",
                            },
                        }}
                        startIcon={<PersonPinIcon />}
                        onClick={handleClientClick}
                    >
                        Client
                    </Button>

                    {/* Driver Button */}
                    <Button
                        variant="contained"
                        color="secondary"
                        sx={{
                            padding: "16px 32px",
                            fontSize: "16px",
                            borderRadius: "10px",
                            width: "45%",
                            textTransform: "none",
                            boxShadow: 3,
                            "&:hover": {
                                backgroundColor: "#f44336",
                                transform: "scale(1.05)",
                                transition: "0.3s",
                            },
                        }}
                        startIcon={<DirectionsCarIcon />}
                        onClick={handleDriverClick}
                    >
                        Chauffeur
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
};

export default Login;
