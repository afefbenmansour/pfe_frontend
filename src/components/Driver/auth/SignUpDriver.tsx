import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import {
    Container, TextField, Button, Typography, Box, Paper, InputAdornment, MenuItem
} from "@mui/material";
import PersonIcon from '@mui/icons-material/Person';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import { useCreateDriver, useCreateVehicle } from "../../../api";
type FormData = {
    username: string;
    email: string;
    password: string;
    phone: string;
    name: string;
    routeId: number;
    vehicle: {
        brand: string;
        model: string;
        plate: string;
        status: string;
        location: string;
        numbrPlaces: number;
    };
};

export default function SignUpDriver() {
    const { register, handleSubmit, reset, formState: { errors, isValid } } = useForm<FormData>();
    const { mutateAsync: createVehicle } = useCreateVehicle();
    const { mutate: createDriver, isError, error } = useCreateDriver();

    const onSubmit: SubmitHandler<FormData> = async (data) => {
        try {
            const vehicle = await createVehicle({
                brand: data.vehicle.brand,
                model: data.vehicle.model,
                plate: data.vehicle.plate,
                status: data.vehicle.status,
                location: data.vehicle.location,
                numbrPlaces: data.vehicle.numbrPlaces
            });

            createDriver({
                username: data.username,
                email: data.email,
                phone: data.phone,
                password: data.password,
                role: "driver",
                vehicleId: vehicle.id,
                routeId: data.routeId
            });

            reset();
        } catch (err) {
            console.error("Submission error", err);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Paper elevation={3} sx={{ padding: 2, mt: 2, textAlign: "center" }}>
                <Typography variant="h4" sx={{ mt: 3 }}>Create Driver</Typography>
                <Box mb={2}>
                    <form onSubmit={handleSubmit(onSubmit)}>

                        {/* Driver Info */}
                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Name"
                                variant="outlined"
                                {...register('name', { required: "Name is required" })}
                                error={!!errors.name}
                                helperText={errors.name?.message}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <PersonIcon />
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Box>

                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Username"
                                variant="outlined"
                                {...register('username', { required: "Username is required" })}
                                error={!!errors.username}
                                helperText={errors.username?.message}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <PersonIcon />
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Box>

                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Phone"
                                variant="outlined"
                                {...register('phone', { required: "Phone is required" })}
                                error={!!errors.phone}
                                helperText={errors.phone?.message}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <PhoneAndroidIcon />
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Box>

                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Email"
                                variant="outlined"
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
                                    )
                                }}
                            />
                        </Box>

                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Password"
                                type="password"
                                variant="outlined"
                                {...register('password', { required: "Password is required" })}
                                error={!!errors.password}
                                helperText={errors.password?.message}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LockIcon />
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Box>

                        {/* Route ID (manuelle ou à améliorer) */}
                        {/*<Box mb={2}>*/}
                        {/*    <TextField*/}
                        {/*        fullWidth*/}
                        {/*        label="Route ID"*/}
                        {/*        type="number"*/}
                        {/*        variant="outlined"*/}
                        {/*        {...register("routeId", {*/}
                        {/*            required: "Route ID is required",*/}
                        {/*            valueAsNumber: true*/}
                        {/*        })}*/}
                        {/*        error={!!errors.routeId}*/}
                        {/*        helperText={errors.routeId?.message}*/}
                        {/*    />*/}
                        {/*</Box>*/}

                        {/* Vehicle Info */}
                        <Typography variant="h6" sx={{ mt: 3 }}>Vehicle Information</Typography>

                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Brand"
                                variant="outlined"
                                {...register("vehicle.brand", { required: "Brand is required" })}
                                error={!!errors.vehicle?.brand}
                                helperText={errors.vehicle?.brand?.message}
                            />
                        </Box>

                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Model"
                                variant="outlined"
                                {...register("vehicle.model", { required: "Model is required" })}
                                error={!!errors.vehicle?.model}
                                helperText={errors.vehicle?.model?.message}
                            />
                        </Box>

                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Plate Number"
                                variant="outlined"
                                {...register("vehicle.plate", { required: "Plate is required" })}
                                error={!!errors.vehicle?.plate}
                                helperText={errors.vehicle?.plate?.message}
                            />
                        </Box>
                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Status"
                                select
                                defaultValue="available"
                                {...register("vehicle.status", { required: "Status is required" })}
                                error={!!errors.vehicle?.status}
                                helperText={errors.vehicle?.status?.message}
                            >
                                <MenuItem value="available">Available</MenuItem>
                                <MenuItem value="in_service">In Service</MenuItem>
                                <MenuItem value="maintenance">Maintenance</MenuItem>
                            </TextField>
                        </Box>
                        <Box mb={2}>
                            <TextField
                                fullWidth
                                label="Location"
                                {...register("vehicle.location", { required: "Location is required" })}
                                error={!!errors.vehicle?.location}
                                helperText={errors.vehicle?.location?.message}
                            />
                        </Box>
                        <Box mb={2}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Number of Places"
                                {...register("vehicle.numbrPlaces", { required: "Number of places is required", valueAsNumber: true })}
                                error={!!errors.vehicle?.numbrPlaces}
                                helperText={errors.vehicle?.numbrPlaces?.message}
                            />
                        </Box>
                        <Button
                            variant="contained"
                            color="primary"
                            type="submit"
                            fullWidth
                            sx={{ mt: 2 }}
                        >
                            {isValid ? "Creating..." : "Sign Up"}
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
