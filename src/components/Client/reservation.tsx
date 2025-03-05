import React, { useEffect, useState } from 'react';
import { Autocomplete, Box, Button, Container, Paper, TextField, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { DatePicker, TimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

export default function Reservation() {
    const villes = ["Tunis", "Sfax", "Sousse", "Gabès", "Bizerte", "Nabeul", "Jerba", "Tataouin", "Kef", "Kasserine", "Bizerte", "Gbeli", "Touzer", "Gafsa"];

    const [userLocation, setUserLocation] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        control,
        setValue,
        formState: { errors },
    } = useForm();


    useEffect(() => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords;
                    console.log("Latitude:", latitude, "Longitude:", longitude);

                    // Convertir les coordonnées GPS en ville (API de géocodage)
                    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                    const data = await response.json();

                    if (data.address && data.address.city) {
                        setUserLocation(data.address.city);
                        setValue("depart", data.address.city); // Auto-remplir la ville de départ
                    }
                },
                (error) => {
                    console.error("Erreur de localisation :", error);
                }
            );
        } else {
            console.log("La géolocalisation n'est pas prise en charge par ce navigateur.");
        }
    }, [setValue]);

    const onSubmit = (data: any) => {
        console.log("Réservation :", data);
    };

    return (
        <Container maxWidth="sm" sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <Paper elevation={2} sx={{ padding: 4, mt: 2, textAlign: "center" }}>
                <Typography variant="h4" gutterBottom>
                    Réservation
                </Typography>
                <form onSubmit={handleSubmit(onSubmit)}>

                    {/* Ville de départ */}
                    <Box mb={3}>
                        <Controller
                            name="depart"
                            control={control}
                            rules={{ required: "Ville de départ requise" }}
                            render={({ field }) => (
                                <Autocomplete
                                    options={villes}
                                    value={field.value || userLocation || ""}
                                    renderInput={(params) => (
                                        <TextField {...params} label="Ville de départ" error={!!errors.depart} />
                                    )}
                                    onChange={(_, value) => field.onChange(value)}
                                />
                            )}
                        />
                    </Box>

                    {/* Ville d'arrivée */}
                    <Box mb={2}>
                        <Controller
                            name="arrivee"
                            control={control}
                            rules={{ required: "Ville d'arrivée requise" }}
                            render={({ field }) => (
                                <Autocomplete
                                    options={villes}
                                    renderInput={(params) => (
                                        <TextField {...params} label="Ville d'arrivée" error={!!errors.arrivee} />
                                    )}
                                    onChange={(_, value) => field.onChange(value)}
                                />
                            )}
                        />
                    </Box>

                    {/* Date du voyage */}
                    <Box mb={2}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <Controller
                                name="date"
                                control={control}
                                rules={{ required: "Date requise" }}
                                render={({ field }) => (
                                    <DatePicker
                                        label="Date du voyage"
                                        onChange={(date: dayjs.Dayjs | null) => field.onChange(date ? date.format("YYYY-MM-DD") : "")}
                                    />
                                )}
                            />
                        </LocalizationProvider>
                    </Box>

                    {/* Heure du départ */}
                    <Box mb={2}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <Controller
                                name="heure"
                                control={control}
                                rules={{ required: "Heure requise" }}
                                render={({ field }) => (
                                    <TimePicker
                                        label="Heure du départ"
                                        onChange={(time: dayjs.Dayjs | null) => field.onChange(time ? time.format("HH:mm") : "")}
                                    />
                                )}
                            />
                        </LocalizationProvider>
                    </Box>

                    <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
                        Réserver
                    </Button>
                </form>
            </Paper>
        </Container>
    );
}
