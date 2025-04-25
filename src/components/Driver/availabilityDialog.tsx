import React, {useEffect, useState} from "react";
import {
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Button,
    Typography,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    TextField
} from "@mui/material";
import {createReservation, fetchVehicleAvailability} from "../../api";

interface Driver {
    username: string;
    phone: string;
    vehicle: {
        id: number;
        numbrPlaces: number;
    };
}

interface AvailabilityDialogProps {
    open: boolean;
    driver: Driver | null;
    onClose: () => void;
    onConfirm: (seats: number) => void;
}

const AvailabilityDialog: React.FC<AvailabilityDialogProps> = ({
                                                                   open,
                                                                   driver,
                                                                   onClose,
                                                                   onConfirm
                                                               }) => {
    const [selectedSeats, setSelectedSeats] = useState<number>(1);
    const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
    const [availablePlaces, setAvailablePlaces] = useState<number>(0);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // const { mutate: createReservations } = createReservation();

    useEffect(() => {
        if (open && driver?.vehicle?.id) {
            loadAvailablePlaces();
        }
    }, [open, driver]);

    const loadAvailablePlaces = async () => {
        if (!driver?.vehicle?.id) return;

        setIsLoading(true);
        setError(null);
        try {
            const places = await fetchVehicleAvailability(driver.vehicle.id);
            setAvailablePlaces(places);
        } catch (err) {
            console.error("Failed to fetch available places:", err);
            setError(err instanceof Error ? err.message : "Impossible de charger les places disponibles");
        } finally {
            setIsLoading(false);
        }
    };
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!driver?.vehicle?.id) return;
        try {
            await createReservation({
                vehicleId: driver?.vehicle.id,
                reserved_place: selectedSeats,
                date: new Date(date),
                price: calculatePrice(selectedSeats),
                status: "confirmed"
            });

            onConfirm(selectedSeats);
            onClose();
        } catch (err) {
            setError("Échec de la réservation: " + (err instanceof Error ? err.message : String(err)));
        }
    };
    // const handleSubmit = async (e: React.FormEvent) => {
    //     e.preventDefault();
    //     setError(null);
    //
    //     if (!driver?.vehicle?.id) return;
    //
    //     if (selectedSeats > availablePlaces) {
    //         setError("Pas assez de places disponibles");
    //         return;
    //     }
    //
    //     try {
    //         await createReservations({
    //             status: "confirmed",
    //             date: new Date(date),
    //             price: calculatePrice(selectedSeats),
    //             reserved_place: selectedSeats,
    //             // vehicleId: driver.vehicle.id,
    //             // clientId: currentUser.id, // À ajouter si nécessaire
    //         });
    //
    //         onConfirm(selectedSeats);
    //         onClose();
    //     } catch (err) {
    //         console.error("Reservation failed:", err);
    //         setError(err instanceof Error ? err.message : "Échec de la réservation");
    //     }
    // };

    const calculatePrice = (seats: number): number => {
        return seats * 10;
    };

    if (!driver) return null;

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>Réserver un trajet</DialogTitle>
            <form onSubmit={handleSubmit}>
                <DialogContent>
                    <Typography variant="body1" gutterBottom>
                        Conducteur: {driver.username}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Téléphone: {driver.phone}
                    </Typography>
                    {/*<Typography variant="body1" gutterBottom>*/}
                    {/*    Places disponibles: {isLoading ? "Chargement..." : `${availablePlaces}/${driver.vehicle.numbrPlaces}`}*/}
                    {/*</Typography>*/}

                    {error && (
                        <Typography color="error" gutterBottom>
                            {error}
                        </Typography>
                    )}

                    <FormControl fullWidth margin="normal">
                        <InputLabel>Nombre de places</InputLabel>
                        <Select
                            value={selectedSeats}
                            onChange={(e) => setSelectedSeats(Number(e.target.value))}
                            label="Nombre de places"
                            disabled={isLoading || availablePlaces <= 0}
                        >
                            {Array.from(
                                { length: Math.min(availablePlaces, driver.vehicle.numbrPlaces) },
                                (_, i) => (
                                    <MenuItem key={i + 1} value={i + 1}>
                                        {i + 1} place{i + 1 !== 1 ? 's' : ''}
                                    </MenuItem>
                                )
                            )}
                        </Select>
                    </FormControl>

                    <TextField
                        label="Date du trajet"
                        type="date"
                        fullWidth
                        margin="normal"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        InputLabelProps={{ shrink: true }}
                        disabled={isLoading}
                    />
                </DialogContent>

                <DialogActions>
                    <Button onClick={onClose}>Annuler</Button>
                    <Button
                        type="submit"
                        color="primary"
                        disabled={isLoading || availablePlaces <= 0}
                    >
                        {isLoading ? "Chargement..." : "Confirmer"}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default AvailabilityDialog;