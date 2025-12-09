// import { Box, Button, Container, InputAdornment, Paper, TextField, Typography } from "@mui/material";
// import { useForm } from "react-hook-form";
// import { useNavigate } from "react-router-dom";
// import { useMutation } from "@tanstack/react-query";
// import React, { useState } from "react";
// import LockIcon from '@mui/icons-material/Lock';
// import EmailIcon from "@mui/icons-material/Email";
// import AddIcCallIcon from "@mui/icons-material/AddIcCall";
// import {useAuth} from "../../../context/AuthContext";
//
// const API_DRIVER_SIGNIN = "http://localhost:3000/drivers/signIn";
//
// // export default function SignInDriver() {
// //     const { register, handleSubmit, formState: { errors } } = useForm();
// //     const navigate = useNavigate();
// //     const [isLoading, setIsLoading] = useState(false);
// //
// //     const { mutate, isError, error } = useMutation({
// //         mutationFn: async (formData: { contact: string; password: string }) => {
// //             const response = await fetch(API_DRIVER_SIGNIN, {
// //                 method: "POST",
// //                 headers: { "Content-Type": "application/json" },
// //                 body: JSON.stringify(formData),
// //             });
// //
// //             if (!response.ok) throw new Error("Email/téléphone ou mot de passe incorrect");
// //             return response.json();
// //         },
// //         onSuccess: (data) => {
// //             localStorage.setItem("driver", JSON.stringify(data));
// //             navigate("/driver/auth/home");
// //         },
// //         onError: () => {
// //             setIsLoading(false);
// //         },
// //     });
// export default function SignInDriver() {
//     const { register, handleSubmit, formState: { errors } } = useForm();
//     const navigate = useNavigate();
//     const { login } = useAuth(); // Utilisez le hook useAuth
//     const [isLoading, setIsLoading] = useState(false);
//     const { mutate, isError, error } = useMutation({
//         mutationFn: async (formData: { contact: string; password: string }) => {
//             const response = await fetch(API_DRIVER_SIGNIN, {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(formData),
//             });
//
//             if (!response.ok) throw new Error("Email/téléphone ou mot de passe incorrect");
//             return response.json();
//         },
//         // onSuccess: (data) => {
//         //
//         //     const token = data.token || data.accessToken || data.jwt;
//         //     const driverInfo = data.driver || data.user || data;
//         //
//         //     if (!token) {
//         //         console.error("Token manquant dans la réponse:", data);
//         //         throw new Error("Erreur d'authentification: token manquant");
//         //     }
//         //
//         //     if (!driverInfo?.id) {
//         //         console.error("Données utilisateur manquantes:", data);
//         //         throw new Error("Erreur d'authentification: données utilisateur incomplètes");
//         //     }
//         //
//         //     login(token, {
//         //         id: driverInfo.id,
//         //         name: driverInfo.name || driverInfo.username || 'Conducteur',
//         //         email: driverInfo.email || '',
//         //         vehicleNumber: driverInfo.vehicleNumber || driverInfo.vehicle?.plate || '',
//         //         phone: driverInfo.phone || '',
//         //         availableSeats: driverInfo.availableSeats || driverInfo.seats || 0,
//         //         routeId: driverInfo.routeId || null,
//         //         profilePhoto: driverInfo.profilePhoto || driverInfo.avatar || '',
//         //         role: "driver"
//         //     });
//         //
//         //     navigate("/driver/auth/home");
//         // },
//         onSuccess: ({ token, driver }) => {
//             // Validation minimale
//             if (!token || !driver?.id) {
//                 throw new Error("Réponse d'authentification incomplète");
//             }
//
//             // Transformation avec destructuring et valeurs par défaut
//             login(token, {
//                 id: driver.id,
//                 name: driver.name || 'Conducteur',
//                 email: driver.email || '',
//                 ...(driver.vehicleNumber && { vehicleNumber: driver.vehicleNumber }),
//                 ...(driver.phone && { phone: driver.phone }),
//                 availableSeats: driver.availableSeats ?? 0,
//                 routeId: driver.routeId ?? null,
//                 ...(driver.profilePhoto && { profilePhoto: driver.profilePhoto }),
//                 role: "driver"
//             });
//
//             navigate("/driver/auth/home");
//         },
//         onError: (error) => {
//             setIsLoading(false);
//             console.error("Erreur de connexion:", error);
//         },
//     });
//     // const { mutate, isError, error } = useMutation({
//     //     mutationFn: async (formData: { contact: string; password: string }) => {
//     //         const response = await fetch(API_DRIVER_SIGNIN, {
//     //             method: "POST",
//     //             headers: { "Content-Type": "application/json" },
//     //             body: JSON.stringify(formData),
//     //         });
//     //
//     //         if (!response.ok) throw new Error("Email/téléphone ou mot de passe incorrect");
//     //         return response.json();
//     //     },
//     //     onSuccess: (data) => {
//     //         // Utilisez la méthode login du contexte d'authentification
//     //         login(data.token, {
//     //             id: data.driver.id,
//     //             name: data.driver.name,
//     //             email: data.driver.email,
//     //             vehicleNumber: data.driver.vehicleNumber,
//     //             phone: data.driver.phone,
//     //             availableSeats: data.driver.availableSeats,
//     //             routeId: data.driver.routeId,
//     //             profilePhoto: data.driver.profilePhoto,
//     //             role: "driver"
//     //         });
//     //         navigate("/driver/auth/home");
//     //     },
//     //     onError: () => {
//     //         setIsLoading(false);
//     //     },
//     // });
//
//     const onSubmit = (formData: any) => {
//         setIsLoading(true);
//         mutate(formData);
//     };
//
//     return (
//         <Container maxWidth="sm">
//             <Paper elevation={3} sx={{ padding: 4, mt: 5, textAlign: "center" }}>
//                 <img
//                     width="40%"
//                     height="auto"
//                     src="https://previews.123rf.com/images/vitechek/vitechek1912/vitechek191200200/137940092-connexion-de-l-utilisateur-ou-ic%C3%B4ne-d-authentification-symbole-de-la-personne-humaine-vecteur.jpg"
//                     alt="Sign-in Icon"
//                     loading="lazy"
//                 />
//
//                 <form onSubmit={handleSubmit(onSubmit)}>
//                     {/* Email ou Téléphone */}
//                     <Box mb={2}>
//                         <TextField
//                             label="Email ou Téléphone"
//                             fullWidth
//                             {...register("contact", {
//                                 required: "Ce champ est requis",
//                                 validate: (value) =>
//                                     /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/.test(value) ||
//                                     /^[0-9]{8,15}$/.test(value) ||
//                                     "Veuillez entrer un email ou un téléphone valide",
//                             })}
//                             error={!!errors.contact}
//                             // helperText={errors.contact?.message}
//                             InputProps={{
//                                 startAdornment: (
//                                     <InputAdornment position="start">
//                                         <EmailIcon /> / <AddIcCallIcon />
//                                     </InputAdornment>
//                                 ),
//                             }}
//                         />
//                     </Box>
//
//                     {/* Mot de passe */}
//                     <Box mb={2}>
//                         <TextField
//                             label="Mot de passe"
//                             fullWidth
//                             type="password"
//                             {...register("password", {
//                                 required: "Le mot de passe est requis",
//                                 minLength: { value: 6, message: "Au moins 8 caractères" },
//                             })}
//                             error={!!errors.password}
//                             // helperText={errors.password?.message}
//                             InputProps={{
//                                 startAdornment: (
//                                     <InputAdornment position="start">
//                                         <LockIcon />
//                                     </InputAdornment>
//                                 ),
//                             }}
//                         />
//                     </Box>
//
//                     {/* Bouton de connexion */}
//                     <Button
//                         type="submit"
//                         variant="contained"
//                         color="primary"
//                         fullWidth
//                         sx={{ mt: 2 }}
//                         disabled={isLoading}
//                     >
//                         {isLoading ? 'Connexion en cours...' : 'Se connecter'}
//                     </Button>
//                 </form>
//
//                 {/* Affichage des erreurs d'authentification */}
//                 {isError && (
//                     <Typography variant="body2" color="error" sx={{ mt: 2 }}>
//                         {error?.message}
//                     </Typography>
//                 )}
//
//
//                 <Typography variant="body2" sx={{ mt: 2 }}>
//                     Pas encore de compte ?{" "}
//                     <a href="/driver/auth/SignUp" style={{ color: "#1976d2", textDecoration: "none" }}>
//                         Inscrivez-vous
//                     </a>
//                 </Typography>
//
//
//                 <Typography variant="body2" sx={{ mt: 1 }}>
//                     <a href="/driver/auth/ResetPassword" style={{ color: "#1976d2", textDecoration: "none" }}>
//                         Mot de passe oublié ?
//                     </a>
//                 </Typography>
//             </Paper>
//         </Container>
//     );
// }
import { Box, Button, Container, InputAdornment, Paper, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import LockIcon from '@mui/icons-material/Lock';
import EmailIcon from "@mui/icons-material/Email";
import AddIcCallIcon from "@mui/icons-material/AddIcCall";
import { useAuth } from "../../../context/AuthContext";

const API_DRIVER_SIGNIN = "http://localhost:3000/drivers/signin";

interface SignInResponse {
    token: string;
    driver: {
        id: number;
        username: string;

        name: string;
        email: string;
        phone:string;
        vehicleNumber: number;
        availablePlaces:number;
        routeId: number;
        profilePhoto:string;
        role: "driver" ;

    };
}

export default function SignInDriver() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { login } = useAuth();
    const [isLoading, setIsLoading] = useState(false);

    const { mutate, isError, error } = useMutation({
        mutationFn: async (formData: { contact: string; password: string }) => {
            const response = await fetch(API_DRIVER_SIGNIN, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Email/phone or password incorrect");
            }

            return await response.json() as SignInResponse;
        },
        onSuccess: (data) => {
            const { token, driver } = data;

            if (!token || !driver?.id) {
                throw new Error("Incomplete authentication response");
            }

            login(token, {
                id: driver.id,
                username: driver.username,
                name: driver.name,
                email: driver.email,
                phone: driver.phone || '',
                // vehicle:{id:0},
                vehicleId:0,
                availablePlaces: driver.availablePlaces || 0,
                routeId: driver.routeId || 0,
                profilePhoto: driver.profilePhoto || '',
                role: "driver"
            });
            setTimeout(() => {
                navigate("/driver/auth/home");
            }, 300);

        },
        onError: (error) => {
            setIsLoading(false);
            console.error("Login error:", error);
        },
    });

    const onSubmit = (formData: any) => {
        setIsLoading(true);
        mutate(formData);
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
                    <Box mb={2}>
                        <TextField
                            label="Email or Phone"
                            fullWidth
                            {...register("contact", {
                                required: "This field is required",
                                validate: (value) =>
                                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/.test(value) ||
                                    /^[0-9]{8,15}$/.test(value) ||
                                    "Please enter a valid email or phone",
                            })}
                            error={!!errors.contact}
                            helperText={errors.contact?.message as string}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <EmailIcon /> / <AddIcCallIcon />
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Box>

                    <Box mb={2}>
                        <TextField
                            label="Password"
                            fullWidth
                            type="password"
                            {...register("password", {
                                required: "Password is required",
                                minLength: { value: 6, message: "At least 6 characters" },
                            })}
                            error={!!errors.password}
                            helperText={errors.password?.message as string}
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
                        disabled={isLoading}
                    >
                        {isLoading ? 'Signing in...' : 'Sign In'}
                    </Button>
                </form>

                {isError && (
                    <Typography variant="body2" color="error" sx={{ mt: 2 }}>
                        {error.message}
                    </Typography>
                )}

                <Typography variant="body2" sx={{ mt: 2 }}>
                    Vous n'avez pas de compte ?{" "}
                    <a href="/driver/auth/signup" style={{ color: "#1976d2", textDecoration: "none" }}>
                        S'inscrire
                    </a>
                </Typography>

                <Typography variant="body2" sx={{ mt: 1 }}>
                    <a href="/driver/auth/forgotPassword" style={{ color: "#1976d2", textDecoration: "none" }}>
                        Mot de passe oubliée?
                    </a>
                </Typography>
            </Paper>
        </Container>
    );
}