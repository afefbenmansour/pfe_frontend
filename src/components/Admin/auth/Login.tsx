// import React, { useState, useEffect } from "react";
// import { Container, TextField, Button, Typography, Box, Paper } from "@mui/material";
// import { createAdmin, fetchAdmin } from "../../../api";
// import { useForm, SubmitHandler } from "react-hook-form";
// import {useNavigate} from "react-router-dom";
//
// type Admin = {
//     id: number;
//     name: string;
//     email: string;
// };
//
// type FormInputs = {
//     contact: string;
//     password: string;
// };
//
// export default function Login() {
//     const navigate = useNavigate();
//     const [admin, setAdmin] = useState<Admin[]>([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState<string | null>(null);
//     const { register, handleSubmit, formState: { errors } } = useForm<FormInputs>();
//
//     useEffect(() => {
//         setLoading(true);
//         fetchAdmin()
//             .then(setAdmin)
//             .catch((err) => setError(err.message))
//             .finally(() => setLoading(false));
//     }, []);
//
//     const onSubmit: SubmitHandler<FormInputs> = async (data) => {
//         try {
//             setLoading(true);
//             const newAdmin = await createAdmin({ name: data.contact, email: data.contact });
//             setAdmin([...admin, newAdmin]);
//             if (newAdmin) {
//                 navigate("/users");
//             }
//         } catch (err) {
//             setError((err as Error).message);
//         } finally {
//             setLoading(false);
//         }
//     };
//
//     return (
//         <Container maxWidth="sm">
//             <Paper elevation={3} sx={{ padding: 4, mt: 5, textAlign: "center" }}>
//                 <Typography variant="h4" gutterBottom> Se connecter </Typography>
//
//                 <form onSubmit={handleSubmit(onSubmit)}>
//                     <Box mb={2}>
//                         <TextField
//                             label="Email ou Téléphone"
//                             fullWidth
//                             {...register("contact", {
//                                 required: "Ce champ est requis",
//                                 validate: (value) =>
//                                     /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/.test(value) ||
//                                     /^[0-9]{8,15}$/.test(value) ||
//                                     "Entrez un email ou un numéro valide",
//                             })}
//                             error={!!errors.contact}
//                             helperText={errors.contact?.message}
//                         />
//                     </Box>
//
//                     <Box mb={2}>
//                         <TextField
//                             label="Mot de passe"
//                             fullWidth
//                             type="password"
//                             {...register("password", {
//                                 required: "Le mot de passe est requis",
//                                 minLength: { value: 6, message: "Doit contenir au moins 6 caractères" },
//                             })}
//                             error={!!errors.password}
//                             helperText={errors.password?.message}
//                         />
//                     </Box>
//
//                     <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
//                         Se connecter
//                     </Button>
//                 </form>
//
//                 <Typography variant="body2" sx={{ mt: 2 }}>
//                     Vous n'avez pas de compte ?{" "}
//                     <a href="/signUp" style={{ color: "#1976d2", textDecoration: "none" }}>
//                         Inscrivez-vous
//                     </a>
//                 </Typography>
//             </Paper>
//             <img
//                 srcSet={`https://st3.depositphotos.com/20524830/34711/v/450/depositphotos_347113084-stock-illustration-abstract-vector-color-map-tunisia.jpg`}
//                 src={`https://st3.depositphotos.com/20524830/34711/v/450/depositphotos_347113084-stock-illustration-abstract-vector-color-map-tunisia.jpg`}
//                 alt={""}
//                 loading="lazy"
//             />
//         </Container>
//     );
// }
import React from 'react';

function Login() {
    return (
        <div></div>
    );
}

export default Login;