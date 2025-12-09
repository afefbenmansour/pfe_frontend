// import React from "react";
// import { SubmitHandler, useForm } from "react-hook-form";
// import {
//     Container, TextField, Button, Typography, Box, Paper,
//     InputAdornment, MenuItem, CircularProgress
// } from "@mui/material";
// import {
//     Person as PersonIcon,
//     PhoneAndroid as PhoneAndroidIcon,
//     Email as EmailIcon,
//     Lock as LockIcon,
//     DirectionsCar as CarIcon
// } from "@mui/icons-material";
// import { useCreateDriver, useCreateVehicle } from "../../../api";
//
// type FormData = {
//     id:number;
//     username: string;
//     email: string;
//     password: string;
//     phone: string;
//     name: string;
//     availablePlaces:number,
//     routeId: number;
//     vehicle: {
//         brand: string;
//         model: string;
//         plate: string;
//         status: string;
//         location: string;
//         numbrPlaces: number;
//         vehicleNumber: number;
//     };
// };
//
// const vehicleStatusOptions = [
//     { value: "available", label: "Available" },
//     { value: "in_service", label: "In Service" },
//     { value: "maintenance", label: "Maintenance" }
// ];
//
// export default function SignUpDriver() {
//     const {
//         register,
//         handleSubmit,
//         reset,
//         formState: { errors, isSubmitting }
//     } = useForm<FormData>({
//         mode: "onBlur"
//     });
//
//     const { mutateAsync: createVehicle } = useCreateVehicle();
//     const { mutate: createDriver, isError, error, isPending } = useCreateDriver();
//
//     const onSubmit: SubmitHandler<FormData> = async (data) => {
//         try {
//
//             const vehicle = await createVehicle({
//                 brand: data.vehicle.brand,
//                 model: data.vehicle.model,
//                 plate: data.vehicle.plate,
//                 status: data.vehicle.status,
//                 location: data.vehicle.location,
//                 numbrPlaces: data.vehicle.numbrPlaces,
//                 vehicleNumber:data.vehicle.vehicleNumber,
//                 // driverId:data.id,
//             });
//
//
//              createDriver({
//                 username: data.username,
//                 email: data.email,
//                 phone: data.phone,
//                 password: data.password,
//                 availablePlaces:data.availablePlaces,
//                 role: "driver",
//                 vehicleId: vehicle.id,
//                 routeId: data.routeId
//             });
//
//             reset();
//         } catch (err) {
//             console.error("Submission error", err);
//         }
//     };
//
//     return (
//         <Container maxWidth="md" sx={{ py: 4 }}>
//             <Paper elevation={3} sx={{ p: 4 }}>
//                 <Typography variant="h4" component="h1" align="center" gutterBottom>
//                     Driver Registration
//                 </Typography>
//
//                 <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ mt: 3 }}>
//                     {/* Driver Information Section */}
//                     <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
//                         <PersonIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
//                         Driver Information
//                     </Typography>
//
//                     <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2}>
//                         <TextField
//                             label="Full Name"
//                             {...register('name', {
//                                 required: "Full name is required",
//                                 minLength: { value: 2, message: "Minimum 2 characters" }
//                             })}
//                             error={!!errors.name}
//                             helperText={errors.name?.message}
//                             margin="normal"
//                         />
//
//                         <TextField
//                             label="Username"
//                             {...register('username', {
//                                 required: "Username is required",
//                                 minLength: { value: 4, message: "Minimum 4 characters" }
//                             })}
//                             error={!!errors.username}
//                             helperText={errors.username?.message}
//                             margin="normal"
//                         />
//                     </Box>
//
//                     <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2}>
//                         <TextField
//                             label="Phone Number"
//                             {...register('phone', {
//                                 required: "Phone is required",
//                                 // pattern: {
//                                 //     // value: /^[0-9]{10,15}$/,
//                                 //     message: "Enter a valid phone number"
//                                 // }
//                             })}
//                             error={!!errors.phone}
//                             helperText={errors.phone?.message}
//                             margin="normal"
//                             InputProps={{
//                                 startAdornment: (
//                                     <InputAdornment position="start">
//                                         <PhoneAndroidIcon />
//                                     </InputAdornment>
//                                 )
//                             }}
//                         />
//
//                         <TextField
//                             label="Email"
//                             type="email"
//                             {...register('email', {
//                                 required: "Email is required",
//                                 pattern: {
//                                     value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
//                                     message: "Invalid email address"
//                                 }
//                             })}
//                             error={!!errors.email}
//                             helperText={errors.email?.message}
//                             margin="normal"
//                             InputProps={{
//                                 startAdornment: (
//                                     <InputAdornment position="start">
//                                         <EmailIcon />
//                                     </InputAdornment>
//                                 )
//                             }}
//                         />
//                     </Box>
//                     <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2}>
//                         <TextField
//                             label="Password"
//                             type="password"
//                             fullWidth
//                             {...register('password', {
//                                 required: "Password is required",
//                                 minLength: { value: 8, message: "Minimum 8 characters" }
//                             })}
//                             error={!!errors.password}
//                             helperText={errors.password?.message}
//                             margin="normal"
//                             InputProps={{
//                                 startAdornment: (
//                                     <InputAdornment position="start">
//                                         <LockIcon />
//                                     </InputAdornment>
//                                 )
//                             }}
//                         />
//
//                         <TextField
//                             label="Available places"
//                             type="number"
//                             {...register("availablePlaces", {
//                                 required: "Number of seats is required",
//                                 min: { value: 1, message: "Minimum 1 seat" },
//                                 valueAsNumber: true
//                             })}
//                             error={!!errors.availablePlaces}
//                             helperText={errors.availablePlaces?.message}
//                             margin="normal"
//                         />
//                     </Box>
//
//
//                     {/* Vehicle Information Section */}
//                     <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
//                         <CarIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
//                         Vehicle Information
//                     </Typography>
//
//                     <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2}>
//                         <TextField
//                             label="Brand"
//                             {...register("vehicle.brand", {
//                                 required: "Brand is required",
//                                 minLength: { value: 2, message: "Minimum 2 characters" }
//                             })}
//                             error={!!errors.vehicle?.brand}
//                             helperText={errors.vehicle?.brand?.message}
//                             margin="normal"
//                         />
//
//                         <TextField
//                             label="Model"
//                             {...register("vehicle.model", {
//                                 required: "Model is required",
//                                 minLength: { value: 2, message: "Minimum 2 characters" }
//                             })}
//                             error={!!errors.vehicle?.model}
//                             helperText={errors.vehicle?.model?.message}
//                             margin="normal"
//                         />
//                     </Box>
//
//                     <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2}>
//                         <TextField
//                             label="License Plate"
//                             {...register("vehicle.plate", {
//                                 required: "Plate is required",
//                                 // pattern: {
//                                 //     value: /^[A-Z0-9-]+$/i,
//                                 //     message: "Invalid plate format"
//                                 // }
//                             })}
//                             error={!!errors.vehicle?.plate}
//                             helperText={errors.vehicle?.plate?.message}
//                             margin="normal"
//                         />
//
//                         <TextField
//                             label="Status"
//                             select
//                             defaultValue="available"
//                             {...register("vehicle.status", { required: "Status is required" })}
//                             error={!!errors.vehicle?.status}
//                             helperText={errors.vehicle?.status?.message}
//                             margin="normal"
//                         >
//                             {vehicleStatusOptions.map((option) => (
//                                 <MenuItem key={option.value} value={option.value}>
//                                     {option.label}
//                                 </MenuItem>
//                             ))}
//                         </TextField>
//                     </Box>
//
//                     <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2}>
//                         <TextField
//                             label="Location"
//                             {...register("vehicle.location", {
//                                 required: "Location is required",
//                                 minLength: { value: 3, message: "Minimum 3 characters" }
//                             })}
//                             error={!!errors.vehicle?.location}
//                             helperText={errors.vehicle?.location?.message}
//                             margin="normal"
//                         />
//
//                         <TextField
//                             label="Number of Seats"
//                             type="number"
//                             {...register("vehicle.numbrPlaces", {
//                                 required: "Number of seats is required",
//                                 min: { value: 1, message: "Minimum 1 seat" },
//                                 valueAsNumber: true
//                             })}
//                             error={!!errors.vehicle?.numbrPlaces}
//                             helperText={errors.vehicle?.numbrPlaces?.message}
//                             margin="normal"
//                         />
//                     </Box>
//                     <Box>
//                         <TextField
//                             label="Vehicle number"
//                             type="number"
//                             {...register("vehicle.vehicleNumber", {
//                                 required: "Number of seats is required",
//                                 min: { value: 1, message: "Minimum 1 seat" },
//                                 valueAsNumber: true
//                             })}
//                             error={!!errors.vehicle?.vehicleNumber}
//                             helperText={errors.vehicle?.vehicleNumber?.message}
//                             margin="normal"
//                         />
//                     </Box>
//
//                     <Box mt={4}>
//                         <Button
//                             type="submit"
//                             variant="contained"
//                             color="primary"
//                             fullWidth
//                             size="large"
//                             disabled={isPending || isSubmitting}
//                         >
//                             {isPending ? (
//                                 <CircularProgress size={24} color="inherit" />
//                             ) : (
//                                 "Register as Driver"
//                             )}
//                         </Button>
//                     </Box>
//
//                     {isError && (
//                         <Typography color="error" align="center" sx={{ mt: 2 }}>
//                             {error?.message || "Registration failed. Please try again."}
//                         </Typography>
//                     )}
//
//                     <Typography variant="body2" align="center" sx={{ mt: 3 }}>
//                         Already have an account?{' '}
//                         <a
//                             href="/driver/auth/SignIn"
//                             style={{
//                                 color: "#1976d2",
//                                 textDecoration: "none",
//                                 fontWeight: 500
//                             }}
//                         >
//                             Sign In
//                         </a>
//                     </Typography>
//                 </Box>
//             </Paper>
//         </Container>
//     );
// }


import React, { useState, useEffect } from "react";
import {
    Container, TextField, Button, Typography, Box, Paper,
    InputAdornment, MenuItem, Dialog, DialogTitle, DialogContent, DialogActions
} from "@mui/material";
import {
    DirectionsCar as CarIcon,
    Person as PersonIcon,
    PhoneAndroid as PhoneIcon,
    Email as EmailIcon,
    Lock as LockIcon,
    Place as PlaceIcon
} from "@mui/icons-material";
import { useForm, SubmitHandler } from "react-hook-form";
import {useCreateVehicle, useCreateDriver, useRoutes} from "../../../api";

const vehicleStatusOptions = [
    { value: "available", label: "Available" },
    { value: "in_service", label: "In Service" },
    { value: "maintenance", label: "Maintenance" }
];

type VehicleFormData = {
    brand: string;
    model: string;
    plate: string;
    status: string;
    location: string;
    numbrPlaces: number;
    vehicleNumber: number;
};

type DriverFormData = {
    name: string;
    username: string;
    email: string;
    password: string;
    phone: string;
    availablePlaces: number;
    // routeDestination: string; // Changed from routeId to routeDestination
};

export default function SignUpDriver() {
    const {
        register: registerVehicle,
        handleSubmit: handleVehicleSubmit,
        formState: { errors: vehicleErrors },
        reset: resetVehicleForm
    } = useForm<VehicleFormData>();

    const {
        register: registerDriver,
        handleSubmit: handleDriverSubmit,
        formState: { errors: driverErrors },
        reset: resetDriverForm
    } = useForm<DriverFormData>();

    const [dialogOpen, setDialogOpen] = useState(false);
    const [createdVehicleId, setCreatedVehicleId] = useState<number | null>(null);
    const [routes, setRoutes] = useState<Array<{id: number, destination: string}>>([]);
    const [filteredRoutes, setFilteredRoutes] = useState<Array<{id: number, destination: string}>>([]);

    const { mutateAsync: createVehicle } = useCreateVehicle();
    const { mutateAsync: createDriver } = useCreateDriver();
    const { data: routesData } = useRoutes();

    useEffect(() => {
        if (routesData) {
            setRoutes(routesData);
            setFilteredRoutes(routesData);
        }
    }, [routesData]);

    const onVehicleSubmit: SubmitHandler<VehicleFormData> = async (data) => {
        try {
            const vehicle = await createVehicle(data);
            setCreatedVehicleId(vehicle.id);
            setDialogOpen(true);
        } catch (error) {
            console.error("Vehicle creation failed", error);
        }
    };

    const onDriverSubmit: SubmitHandler<DriverFormData> = async (data) => {
        if (!createdVehicleId) return;
        try {
            // Find the selected route
            // const selectedRoute = routes.find(route => route.destination === data.routeDestination);

            // if (!selectedRoute) {
            //     console.error("Selected route not found");
            //     return;
            // }

            await createDriver({
                ...data,
                role: "driver",
                vehicleId: createdVehicleId,
                // routeId: selectedRoute.id // Map destination back to routeId for API
            });
            resetDriverForm();
            resetVehicleForm();
            setDialogOpen(false);
            setCreatedVehicleId(null);
        } catch (error) {
            console.error("Driver creation failed", error);
        }
    };

    const handleRouteSearch = (searchTerm: string) => {
        if (searchTerm === "") {
            setFilteredRoutes(routes);
        } else {
            const filtered = routes.filter(route =>
                route.destination.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredRoutes(filtered);
        }
    };

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Paper elevation={3} sx={{ p: 4 , mt:4}}>
                <Typography variant="h4" align="center" gutterBottom>
                    Inscription de Véhiclue
                </Typography>

                <Box component="form" onSubmit={handleVehicleSubmit(onVehicleSubmit)} noValidate>
                    <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2} mt={4}>
                        <TextField
                            label="Marque"
                            {...registerVehicle("brand", { required: "Required" })}
                            error={!!vehicleErrors.brand}
                            helperText={vehicleErrors.brand?.message}
                        />
                        <TextField
                            label="Modele"
                            {...registerVehicle("model", { required: "Required" })}
                            error={!!vehicleErrors.model}
                            helperText={vehicleErrors.model?.message}
                        />
                    </Box>

                    <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2} mt={4}>
                        <TextField
                            label="Plate"
                            {...registerVehicle("plate", { required: "Required" })}
                            error={!!vehicleErrors.plate}
                            helperText={vehicleErrors.plate?.message}
                        />
                        <TextField
                            label="Destination"
                            {...registerVehicle("location", { required: "Required" })}
                            error={!!vehicleErrors.location}
                            helperText={vehicleErrors.location?.message}
                        />
                        {/*<TextField*/}
                        {/*    label="Status"*/}
                        {/*    select*/}
                        {/*    defaultValue="available"*/}
                        {/*    {...registerVehicle("status", { required: "Required" })}*/}
                        {/*    error={!!vehicleErrors.status}*/}
                        {/*    helperText={vehicleErrors.status?.message}*/}
                        {/*>*/}
                        {/*    {vehicleStatusOptions.map((option) => (*/}
                        {/*        <MenuItem key={option.value} value={option.value}>*/}
                        {/*            {option.label}*/}
                        {/*        </MenuItem>*/}
                        {/*    ))}*/}
                        {/*</TextField>*/}
                    </Box>

                    <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2} mt={4}>

                        <TextField
                            label="Nombre de place"
                            type="number"
                            {...registerVehicle("numbrPlaces", { required: "Required", valueAsNumber: true })}
                            error={!!vehicleErrors.numbrPlaces}
                            helperText={vehicleErrors.numbrPlaces?.message}
                        />
                        <TextField
                            label="Nombre de vehicule"
                            type="number"
                            {...registerVehicle("vehicleNumber", { required: "Required", valueAsNumber: true })}
                            error={!!vehicleErrors.vehicleNumber}
                            helperText={vehicleErrors.vehicleNumber?.message}
                        />
                    </Box>

                    <Box mt={4}>

                    </Box>

                    <Box mt={4}>
                        <Button type="submit" variant="contained" fullWidth>
                            Créer
                        </Button>
                    </Box>
                </Box>
            </Paper>

            {/* Driver Dialog */}
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} fullWidth maxWidth="sm">
                <DialogTitle>Inscription Chauffeur</DialogTitle>
                <Box component="form" onSubmit={handleDriverSubmit(onDriverSubmit)} noValidate>
                    <DialogContent>
                        <TextField
                            fullWidth
                            label="Nom"
                            {...registerDriver("name", { required: "Required" })}
                            error={!!driverErrors.name}
                            helperText={driverErrors.name?.message}
                            margin="normal"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <PersonIcon />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <TextField
                            fullWidth
                            label="Username"
                            {...registerDriver("username", { required: "Required" })}
                            error={!!driverErrors.username}
                            helperText={driverErrors.username?.message}
                            margin="normal"
                        />
                        <TextField
                            fullWidth
                            label="Email"
                            {...registerDriver("email", {
                                required: "Required",
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: "Invalid email"
                                }
                            })}
                            error={!!driverErrors.email}
                            helperText={driverErrors.email?.message}
                            margin="normal"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <EmailIcon />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <TextField
                            fullWidth
                            label="Mot de passe"
                            type="password"
                            {...registerDriver("password", { required: "Required", minLength: 8 })}
                            error={!!driverErrors.password}
                            helperText={driverErrors.password?.message}
                            margin="normal"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <LockIcon />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <TextField
                            fullWidth
                            label="Téléphone"
                            {...registerDriver("phone", { required: "Required" })}
                            error={!!driverErrors.phone}
                            helperText={driverErrors.phone?.message}
                            margin="normal"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <PhoneIcon />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <TextField
                            fullWidth
                            label="places disponible"
                            type="number"
                            {...registerDriver("availablePlaces", { required: "Required", valueAsNumber: true })}
                            error={!!driverErrors.availablePlaces}
                            helperText={driverErrors.availablePlaces?.message}
                            margin="normal"
                        />

                        {/*<TextField*/}
                        {/*    fullWidth*/}
                        {/*    select*/}
                        {/*    label="Route Destination"*/}
                        {/*    {...registerDriver("routeDestination", { required: "Required" })}*/}
                        {/*    error={!!driverErrors.routeDestination}*/}
                        {/*    helperText={driverErrors.routeDestination?.message}*/}
                        {/*    margin="normal"*/}
                        {/*>*/}
                        {/*    {filteredRoutes.map((route) => (*/}
                        {/*        <MenuItem key={route.id} value={route.destination}>*/}
                        {/*            {route.destination}*/}
                        {/*        </MenuItem>*/}
                        {/*    ))}*/}
                        {/*</TextField>*/}
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setDialogOpen(false)}>Supprimer</Button>
                        <Button type="submit" variant="contained" color="primary">
                            Créer
                        </Button>
                    </DialogActions>
                </Box>
            </Dialog>
        </Container>
    );
}
