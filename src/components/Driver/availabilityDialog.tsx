// // import React, { useEffect, useState } from "react";
// // import {
// //     Dialog,
// //     DialogActions,
// //     DialogContent,
// //     DialogTitle,
// //     Button,
// //     Typography,
// //     FormControl,
// //     InputLabel,
// //     Select,
// //     MenuItem,
// //     TextField
// // } from "@mui/material";
// // import {createReservation, Driver, fetchVehicleAvailability, useDrivers} from "../../api";
// //
// //
// //
// // interface AvailabilityDialogProps {
// //     open: boolean;
// //     driver: Driver | null;
// //     onClose: () => void;
// //     onConfirm: (seats: number) => void;
// // }
// //
// // const AvailabilityDialog: React.FC<AvailabilityDialogProps> = ({
// //                                                                    open,
// //                                                                    driver,
// //                                                                    onClose,
// //                                                                    onConfirm
// //                                                                }) => {
// //     const [selectedSeats, setSelectedSeats] = useState<number>(1);
// //     const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
// //
// //     const [isLoading, setIsLoading] = useState<boolean>(true);
// //     const [error, setError] = useState<string | null>(null);
// //
// //     useEffect(() => {
// //         if (open && driver?.vehicle?.id) {
// //             loadAvailablePlaces();
// //         }
// //     }, [open, driver]);
// //
// //     const loadAvailablePlaces = async () => {
// //         if (!driver?.vehicle?.id) return;
// //
// //         setIsLoading(true);
// //         setError(null);
// //         try {
// //             const places = await fetchVehicleAvailability(driver.vehicle.id);
// //             setAvailablePlaces(places);
// //         } catch (err) {
// //             console.error("Failed to fetch available places:", err);
// //             setError(err instanceof Error ? err.message : "Impossible de charger les places disponibles");
// //         } finally {
// //             setIsLoading(false);
// //         }
// //     };
// //
// //     const handleSubmit = async (e: React.FormEvent) => {
// //         e.preventDefault();
// //         setError(null);
// //
// //         if (!driver?.vehicle?.id) return;
// //
// //         if (selectedSeats > driver.availablePlaces) {
// //             setError("Pas assez de places disponibles.");
// //             return;
// //         }
// //
// //         try {
// //             await createReservation({
// //                 vehicleId: driver.vehicle.id,
// //                 reserved_place: selectedSeats,
// //                 date: new Date(date),
// //                 price: calculatePrice(selectedSeats),
// //                 status: "confirmed"
// //             });
// //
// //             onConfirm(selectedSeats);
// //             onClose();
// //         } catch (err) {
// //             setError("Échec de la réservation: " + (err instanceof Error ? err.message : String(err)));
// //         }
// //     };
// //
// //     const calculatePrice = (seats: number): number => seats * 10;
// //
// //     if (!driver) return null;
// //
// //     return (
// //         <Dialog open={open} onClose={onClose}>
// //             <DialogTitle>Réserver un trajet</DialogTitle>
// //             <form onSubmit={handleSubmit}>
// //                 <DialogContent>
// //                     <Typography variant="body1" gutterBottom>
// //                         Conducteur: {driver.username}
// //                     </Typography>
// //                     <Typography variant="body1" gutterBottom>
// //                         Téléphone: {driver.phone}
// //                     </Typography>
// //                     <Typography variant="body1" gutterBottom>
// //                         Places disponibles: {isLoading ? "Chargement..." : `${driver.availablePlaces}/${driver.vehicle.numbrPlaces}`}
// //                     </Typography>
// //
// //                     {error && (
// //                         <Typography color="error" gutterBottom>
// //                             {error}
// //                         </Typography>
// //                     )}
// //
// //                     <FormControl fullWidth margin="normal" disabled={isLoading || driver.availablePlaces <= 0}>
// //                         <InputLabel>Nombre de places</InputLabel>
// //                         <Select
// //                             value={selectedSeats}
// //                             onChange={(e) => setSelectedSeats(Number(e.target.value))}
// //                             label="Nombre de places"
// //                         >
// //                             {Array.from({ length: driver.availablePlaces }, (_, i) => (
// //                                 <MenuItem key={i + 1} value={i + 1}>
// //                                     {i + 1} place{i + 1 > 1 ? 's' : ''}
// //                                 </MenuItem>
// //                             ))}
// //                         </Select>
// //                     </FormControl>
// //
// //                     <TextField
// //                         label="Date du trajet"
// //                         type="date"
// //                         fullWidth
// //                         margin="normal"
// //                         value={date}
// //                         onChange={(e) => setDate(e.target.value)}
// //                         InputLabelProps={{ shrink: true }}
// //                         disabled={isLoading}
// //                     />
// //                 </DialogContent>
// //
// //                 <DialogActions>
// //                     <Button onClick={onClose}>Annuler</Button>
// //                     <Button
// //                         type="submit"
// //                         color="primary"
// //                         disabled={isLoading || driver.availablePlaces <= 0}
// //                     >
// //                         {isLoading ? "Chargement..." : "Confirmer"}
// //                     </Button>
// //                 </DialogActions>
// //             </form>
// //         </Dialog>
// //     );
// // };
// //
// // export default AvailabilityDialog;
// import React, { useState } from "react";
// import {
//     Dialog,
//     DialogActions,
//     DialogContent,
//     DialogTitle,
//     Button,
//     Typography,
//     FormControl,
//     InputLabel,
//     Select,
//     MenuItem,
//     TextField
// } from "@mui/material";
// import { createReservation, Driver } from "../../api";
//
// interface AvailabilityDialogProps {
//     open: boolean;
//     driver: Driver | null;
//     onClose: () => void;
//     onConfirm: (seats: number) => void;
// }
//
// const AvailabilityDialog: React.FC<AvailabilityDialogProps> = ({
//                                                                    open,
//                                                                    driver,
//                                                                    onClose,
//                                                                    onConfirm
//                                                                }) => {
//     const [selectedSeats, setSelectedSeats] = useState<number>(1);
//     const [date, setDate] = useState<string>(
//         new Date().toISOString().split("T")[0]
//     );
//     const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
//     const [error, setError] = useState<string | null>(null);
//
//     const handleSubmit = async (e: React.FormEvent) => {
//         e.preventDefault();
//         setError(null);
//         if (!driver?.vehicle?.id) return;
//
//         if (selectedSeats > driver.availablePlaces) {
//             setError("Pas assez de places disponibles.");
//             return;
//         }
//
//         setIsSubmitting(true);
//         try {
//             await createReservation({
//                 vehicleId: driver.vehicle.id,
//                 reserved_place: selectedSeats,
//                 date: new Date(date),
//                 price: selectedSeats * 10,
//                 status: "confirmed"
//             });
//             onConfirm(selectedSeats);
//             onClose();
//         } catch (err) {
//             setError(
//                 "Échec de la réservation : " +
//                 (err instanceof Error ? err.message : String(err))
//             );
//         } finally {
//             setIsSubmitting(false);
//         }
//     };
//
//     if (!driver) return null;
//
//     return (
//         <Dialog open={open} onClose={onClose}>
//             <DialogTitle>Réserver un trajet</DialogTitle>
//             <form onSubmit={handleSubmit}>
//                 <DialogContent>
//                     <Typography gutterBottom>
//                         Conducteur : {driver.username}
//                     </Typography>
//                     <Typography gutterBottom>
//                         Téléphone : {driver.phone}
//                     </Typography>
//                     <Typography gutterBottom>
//                         Places disponibles : {driver.availablePlaces}/8
//                         {/*{driver.vehicle.numbrPlaces}*/}
//                     </Typography>
//
//                     {error && (
//                         <Typography color="error" gutterBottom>
//                             {error}
//                         </Typography>
//                     )}
//
//                     <FormControl
//                         fullWidth
//                         margin="normal"
//                         disabled={isSubmitting || driver.availablePlaces <= 0}
//                     >
//                         <InputLabel>Nombre de places</InputLabel>
//                         <Select
//                             value={selectedSeats}
//                             onChange={(e) => setSelectedSeats(+e.target.value)}
//                             label="Nombre de places"
//                         >
//                             {Array.from(
//                                 { length: driver.availablePlaces },
//                                 (_, i) => i + 1
//                             ).map((n) => (
//                                 <MenuItem key={n} value={n}>
//                                     {n} place{n > 1 ? "s" : ""}
//                                 </MenuItem>
//                             ))}
//                         </Select>
//                     </FormControl>
//
//                     <TextField
//                         label="Date du trajet"
//                         type="date"
//                         fullWidth
//                         margin="normal"
//                         value={date}
//                         onChange={(e) => setDate(e.target.value)}
//                         InputLabelProps={{ shrink: true }}
//                         disabled={isSubmitting}
//                     />
//                 </DialogContent>
//
//                 <DialogActions>
//                     <Button onClick={onClose} disabled={isSubmitting}>
//                         Annuler
//                     </Button>
//                     <Button
//                         type="submit"
//                         color="primary"
//                         disabled={isSubmitting || driver.availablePlaces === 0}
//                     >
//                         {isSubmitting ? "En cours..." : "Confirmer"}
//                     </Button>
//                 </DialogActions>
//             </form>
//         </Dialog>
//     );
// };
// export default AvailabilityDialog;

//////////////////////////////////// vesrsion correcte ///////////////////////////////////////////////////////////////////////
// import React, { useState } from "react";
// import {
//     Dialog,
//     DialogActions,
//     DialogContent,
//     DialogTitle,
//     Button,
//     Typography,
//     FormControl,
//     InputLabel,
//     Select,
//     MenuItem,
//     TextField
// } from "@mui/material";
// import { createReservation, Driver, useClients, useVehicles } from "../../api";
//
// interface AvailabilityDialogProps {
//     open: boolean;
//     driver: Driver | null;
//     onClose: () => void;
//     onConfirm: (seats: number) => void;
// }
//
// const AvailabilityDialog: React.FC<AvailabilityDialogProps> = ({
//                                                                    open,
//                                                                    driver,
//                                                                    onClose,
//                                                                    onConfirm
//                                                                }) => {
//     const [selectedSeats, setSelectedSeats] = useState<number>();
//     const [date, setDate] = useState<string>(new Date().toISOString().split("T")[0]);
//     const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
//     const [destination, setDestination] = useState<string>("");
//     const [selectedGouvernorat, setSelectedGouvernorat] = useState<string>("");
//
//     const { data: clients = [] } = useClients();
//     const { data: vehicles = [] } = useVehicles();
//
//     const gouvernorats = [
//         "Béja",  "Bizerte", "Gafsa", "Jendouba",
//         "Kairouan", "Kasserine", "Kébili", "Le Kef", "Mahdia",
//         "Médenine", "Monastir", "Nabeul", "Sfax", "Sidi Bouzid", "Siliana",
//         "Sousse", "Tataouine", "Tozeur", "Tunis", "Zaghouan"
//     ];
//
//     if (!driver || !driver.vehicle) return null;
//
//     const { username, phone, availablePlaces, totalPlaces } = driver;
//
//     const handleSubmit = async (e: React.FormEvent) => {
//         e.preventDefault();
//
//         if (selectedSeats === undefined || selectedSeats <= 0) return;
//
//         const client = clients.find(client => client.id === driver.id);
//         const vehicle = vehicles.find(vehicle => vehicle.id === driver.vehicle.id);
//
//         if (!client || !vehicle) return;
//
//         setIsSubmitting(true);
//         try {
//             await createReservation({
//                 vehicleId: vehicle.id,
//                 reserved_places: selectedSeats,
//                 driverId: driver.id,
//                 totalPlaces: totalPlaces,
//                 clientId: client.id,
//                 date: new Date(date),
//                 status: "confirmed",
//                 // gouvernorat: selectedGouvernorat,
//                 destination:selectedGouvernorat
//             });
//             onConfirm(selectedSeats);
//             onClose();
//         } catch (err) {
//             console.error("Erreur lors de la soumission :", err);
//         } finally {
//             setIsSubmitting(false);
//         }
//     };
//
//     return (
//         <Dialog open={open} onClose={onClose}>
//             <DialogTitle>Réserver un trajet</DialogTitle>
//             <form onSubmit={handleSubmit}>
//                 <DialogContent>
//                     <Typography gutterBottom>Conducteur : {username}</Typography>
//                     <Typography gutterBottom>Téléphone : {phone}</Typography>
//                     <Typography gutterBottom>
//                         Places disponibles : {availablePlaces}/{totalPlaces}
//                     </Typography>
//
//                     {/*<TextField*/}
//                     {/*    label="Destination"*/}
//                     {/*    fullWidth*/}
//                     {/*    margin="normal"*/}
//                     {/*    value={destination}*/}
//                     {/*    onChange={(e) => setDestination(e.target.value)}*/}
//                     {/*    disabled={isSubmitting}*/}
//                     {/*/>*/}
//
//                     <FormControl fullWidth margin="normal">
//                         <InputLabel>Gouvernorat</InputLabel>
//                         <Select
//                             value={selectedGouvernorat}
//                             onChange={(e) => setSelectedGouvernorat(e.target.value)}
//                             label="Gouvernorat"
//                             disabled={isSubmitting}
//                         >
//                             {gouvernorats.map((gov) => (
//                                 <MenuItem key={gov} value={gov}>
//                                     {gov}
//                                 </MenuItem>
//                             ))}
//                         </Select>
//                     </FormControl>
//
//                     <FormControl
//                         fullWidth
//                         margin="normal"
//                         disabled={isSubmitting || availablePlaces <= 0}
//                     >
//                         <InputLabel>Nombre de places</InputLabel>
//                         <Select
//                             value={selectedSeats}
//                             onChange={(e) => setSelectedSeats(+e.target.value)}
//                             label="Nombre de places"
//                         >
//                             {Array.from({ length: availablePlaces }, (_, i) => (
//                                 <MenuItem key={i + 1} value={i + 1}>
//                                     {i + 1} place{i + 1 > 1 ? "s" : ""}
//                                 </MenuItem>
//                             ))}
//                         </Select>
//                     </FormControl>
//
//                     <TextField
//                         label="Date du trajet"
//                         type="date"
//                         fullWidth
//                         margin="normal"
//                         value={date}
//                         onChange={(e) => setDate(e.target.value)}
//                         InputLabelProps={{ shrink: true }}
//                         disabled={isSubmitting}
//                     />
//                 </DialogContent>
//
//                 <DialogActions>
//                     <Button onClick={onClose} disabled={isSubmitting}>
//                         Annuler
//                     </Button>
//
//                     <Button
//                         type="submit"
//                         color="primary"
//                         disabled={isSubmitting || availablePlaces === 0}
//                     >
//                         {isSubmitting ? "En cours..." : "Confirmer"}
//                     </Button>
//                 </DialogActions>
//             </form>
//         </Dialog>
//     );
// };
//
// export default AvailabilityDialog;









import React, { useState } from "react";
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
import {Client, createReservation, Driver, reservePlaces, useClients, useVehicles} from "../../api";
import {User} from "../../context/AuthContext";

interface AvailabilityDialogProps {
    open: boolean;
    driver: Driver | null;
    client: User | null;
    onClose: () => void;
    onConfirm: (seats: number) => void;
}

const AvailabilityDialog: React.FC<AvailabilityDialogProps> = ({
                                                                   open,
                                                                   driver,
                                                                   client,
                                                                   onClose,
                                                                   onConfirm
                                                               }) => {
    const [selectedSeats, setSelectedSeats] = useState<number>(1);
    const [date, setDate] = useState<string>(new Date().toISOString().split("T")[0]);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    const [selectedGouvernorat, setSelectedGouvernorat] = useState<string>("");

    const { data: clients = [] } = useClients();
    const { data: vehicles = [] } = useVehicles();

    const gouvernorats = [
        "Béja", "Bizerte", "Gafsa", "Jendouba",
        "Kairouan", "Kasserine", "Kébili", "Le Kef", "Mahdia",
        "Médenine", "Monastir", "Nabeul", "Sfax", "Sidi Bouzid", "Siliana",
        "Sousse", "Tataouine", "Tozeur", "Tunis", "Zaghouan"
    ];

    if (!driver || !driver.vehicle) return null;

    const { username, phone, availablePlaces, totalPlaces } = driver;

    // const handleSubmit = async (e: React.FormEvent) => {
    //     e.preventDefault();
    //
    //     if (!selectedSeats || selectedSeats <= 0 || !selectedGouvernorat) return;
    //
    //     setIsSubmitting(true);
    //     try {
    //         // Créer la réservation
    //         await createReservation({
    //             vehicleId: driver.vehicle.id,
    //             reserved_places: selectedSeats,
    //             driverId: driver.id,
    //             totalPlaces: totalPlaces,
    //             clientId: clients.find(c => c.id === driver.id)?.id || 0,
    //             date: new Date(date),
    //             status: "confirmed",
    //             destination: selectedGouvernorat
    //         });
    //
    //         // Appeler la callback parent avec le nombre de places
    //         onConfirm(selectedSeats);
    //         onClose();
    //     } catch (err) {
    //         console.error("Erreur lors de la création de réservation:", err);
    //     } finally {
    //         setIsSubmitting(false);
    //     }
    // };
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedSeats || selectedSeats <= 0 || !selectedGouvernorat) {
            return;
        }

        setIsSubmitting(true);
        try {
            // Appel à l'API avec tous les paramètres requis
            const response = await reservePlaces(
                client?.id || 0,
                driver.vehicle.id,
                selectedSeats,
                driver.id,
                selectedGouvernorat,
                0
            );

            console.log("Réservation réussie:", response);

            // Mise à jour de l'état local
            onConfirm(selectedSeats);
            onClose();
        } catch (err) {
            console.error("Erreur lors de la réservation:", err);

        } finally {
            setIsSubmitting(false);
        }
    };
    // const handleSubmit = async (e: React.FormEvent) => {
    //     e.preventDefault();
    //
    //     if (!selectedSeats || selectedSeats <= 0 || !selectedGouvernorat) return;
    //
    //     setIsSubmitting(true);
    //     try {
    //         // Créer la réservation
    //         await createReservation({
    //             vehicleId: driver.vehicle.id,
    //             reserved_places: selectedSeats,
    //             driverId: driver.id,
    //             totalPlaces: totalPlaces,
    //             clientId: clients.find(c => c.id === driver.id)?.id || 0,
    //             date: new Date(date),
    //             status: "confirmed",
    //             destination: selectedGouvernorat
    //         });
    //
    //         // Appeler la callback parent avec le nombre de places
    //         onConfirm(selectedSeats);
    //         onClose();
    //     } catch (err) {
    //         console.error("Erreur lors de la création de réservation:", err);
    //     } finally {
    //         setIsSubmitting(false);
    //     }
    // };
    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>Réserver un trajet</DialogTitle>
            <form onSubmit={handleSubmit}>
                <DialogContent>
                    <Typography gutterBottom>Conducteur : {username}</Typography>
                    <Typography gutterBottom>Téléphone : {phone}</Typography>
                    <Typography gutterBottom>
                        Places disponibles : {availablePlaces}/{totalPlaces}
                    </Typography>

                    <FormControl fullWidth margin="normal" required>
                        <InputLabel>Gouvernorat</InputLabel>
                        <Select
                            value={selectedGouvernorat}
                            onChange={(e) => setSelectedGouvernorat(e.target.value as string)}
                            label="Gouvernorat"
                            disabled={isSubmitting}
                        >
                            {gouvernorats.map((gov) => (
                                <MenuItem key={gov} value={gov}>
                                    {gov}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    <FormControl
                        fullWidth
                        margin="normal"
                        required
                        disabled={isSubmitting || availablePlaces <= 0}
                    >
                        <InputLabel>Nombre de places</InputLabel>
                        <Select
                            value={selectedSeats}
                            onChange={(e) => setSelectedSeats(Number(e.target.value))}
                            label="Nombre de places"
                        >
                            {Array.from({ length: availablePlaces }, (_, i) => i + 1).map(num => (
                                <MenuItem key={num} value={num}>
                                    {num} place{num > 1 ? "s" : ""}
                                </MenuItem>
                            ))}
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
                        disabled={isSubmitting}
                        required
                    />
                </DialogContent>

                <DialogActions>
                    <Button onClick={onClose} disabled={isSubmitting}>
                        Annuler
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        disabled={isSubmitting || !selectedSeats || !selectedGouvernorat}
                    >
                        {isSubmitting ? "En cours..." : "Confirmer"}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default AvailabilityDialog;