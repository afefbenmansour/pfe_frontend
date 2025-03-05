import React from "react";
import { Button, Container, Typography, Box, Paper } from "@mui/material";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import PersonPinIcon from "@mui/icons-material/PersonPin";
import { useNavigate } from "react-router-dom"; // Using useNavigate
import AirportShuttleIcon from '@mui/icons-material/AirportShuttle';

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

                <AirportShuttleIcon sx={{ md: 'flex', mr: 5 }} />

                <Typography variant="h4" gutterBottom>
                    Welcome to the Louage Service
                </Typography>

                <Typography variant="h6" mb={3}>
                    Choose your role to get started:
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
                        Driver
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
};

export default Login;
