import React, { useState } from 'react';
import {
    Box,
    Typography,
    Paper,
    Stack,
    Button,
    Grid,
    TextField,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import { fetchRoutes, updateRoute, deleteRoute, useCreateRoute, useRoutes } from "../../../api";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useForm, SubmitHandler } from "react-hook-form";

interface Route {
    id: number;
    departure: string;
    destination: string;
    price:string;
}

interface RouteForm {
    id?: number;
    departure: string;
    destination: string;
    price:string;
}

type FormData = {
    departure: string;
    destination: string;
    price:string;
};

export default function RoutesAdmin() {
    const queryClient = useQueryClient();
    const { data: routes = [] } = useRoutes();
    const [search, setSearch] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [currentRoute, setCurrentRoute] = useState<RouteForm>({ departure: '', destination: '' , price:''});
    const [isEditing, setIsEditing] = useState(false);

    const { register, handleSubmit, reset, setValue } = useForm<FormData>();

    const createMutation = useCreateRoute();
    const updateMutation = useMutation({
        mutationFn: (updatedRoute: RouteForm) =>
            updateRoute(updatedRoute.id!, updatedRoute.departure, updatedRoute.destination, updatedRoute.price),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['routes'] });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => deleteRoute(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['routes'] });
        },
    });

    const filteredRoutes = routes.filter(route =>
        route.departure.toLowerCase().includes(search.toLowerCase()) ||
        route.destination.toLowerCase().includes(search.toLowerCase()||
        route.price)
    );

    const handleAddClick = () => {
        setCurrentRoute({ departure: '', destination: '', price:'' });
        setIsEditing(false);
        setOpenDialog(true);
        reset();
    };

    const handleEditClick = (route: Route) => {
        setCurrentRoute(route);
        setIsEditing(true);
        setOpenDialog(true);
        reset({
            departure: route.departure,
            destination: route.destination,
        });
    };

    const handleDeleteClick = (id: number) => {
        deleteMutation.mutate(id);
    };

    const onSubmit: SubmitHandler<FormData> = async (data) => {
        try {
            if (isEditing && currentRoute.id) {
                await updateMutation.mutateAsync({
                    id: currentRoute.id,
                    ...data,
                });
            } else {
                await createMutation.mutateAsync(data);
            }
            setOpenDialog(false);
            reset();
        } catch (err) {
            console.error("Erreur lors de la soumission :", err);
        }
    };

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 3 }}>Gestion des Routes</Typography>

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={handleAddClick}
                >
                    Ajouter une Route
                </Button>
            </Box>

            <Paper sx={{ p: 3 }}>
                <TextField
                    label="Rechercher"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    fullWidth
                    sx={{ mb: 3 }}
                />
                <Grid container spacing={2}>
                    {filteredRoutes.map((route) => {
                        return (
                            <Grid item xs={12} key={route.id}>
                                <Paper sx={{p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                    <Stack spacing={0.5}>
                                        <Typography variant="body2" color="text.secondary">
                                            {route.departure} → {route.destination}
                                        </Typography>
                                    </Stack>
                                    <Stack>price: {route.price}DT</Stack>
                                    <Stack direction="row" spacing={1}>
                                        <IconButton
                                            color="primary"
                                            onClick={() => handleEditClick(route)}
                                        >
                                            <Edit/>
                                        </IconButton>
                                        <IconButton
                                            color="error"
                                            onClick={() => handleDeleteClick(route.id)}
                                        >
                                            <Delete/>
                                        </IconButton>
                                    </Stack>
                                </Paper>
                            </Grid>
                        )

                    })}
                </Grid>
            </Paper>

            <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <DialogTitle>
                        {isEditing ? 'Modifier la Route' : 'Ajouter une Nouvelle Route'}
                    </DialogTitle>
                    <DialogContent>
                        <Stack spacing={2} sx={{ mt: 1, minWidth: '400px' }}>
                            <TextField
                                {...register("departure", { required: true })}
                                label="Départ"
                                defaultValue={currentRoute.departure}
                                fullWidth
                            />
                            <TextField
                                {...register("destination", { required: true })}
                                label="Destination"
                                defaultValue={currentRoute.destination}
                                fullWidth
                            />
                            <TextField
                                {...register("price", { required: true })}
                                label="Price"
                                defaultValue={currentRoute.price}
                                fullWidth
                            />
                        </Stack>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setOpenDialog(false)}>Annuler</Button>
                        <Button
                            type="submit"
                            variant="contained"
                        >
                            {isEditing ? 'Modifier' : 'Ajouter'}
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Box>
    );
}
