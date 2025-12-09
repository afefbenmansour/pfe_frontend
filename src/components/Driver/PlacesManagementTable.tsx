// import React, { useState } from 'react';
// import {
//     Box,
//     Card,
//     CardContent,
//     Typography,
//     Table,
//     TableHead,
//     TableRow,
//     TableCell,
//     TableBody,
//     TableContainer,
//     Paper,
//     Select,
//     MenuItem,
//     Button,
// } from '@mui/material';
// import { Check as CheckIcon, Clear as ClearIcon } from '@mui/icons-material';
// import { usePlaces } from './PlacesContext';
// import {Driver, updateSeats} from "../../api";
// import {useAuth} from "../../context/AuthContext";
//
//
// // Composant pour gérer la modification des places disponibles
//
//
// const PlacesManagementTable: React.FC<Driver> = () => {
//     const { places, updatePlace } = usePlaces();
//     const { currentUser: driver, loading,isAuthenticated } = useAuth();
//     const [hasChanges, setHasChanges] = useState(false);
//     console.log(places);
//     const handleAvailabilityChange = (id: number, value: number) => {
//         updatePlace(id, value);
//         setHasChanges(true);
//     };
//
//     const availablePlace = async () => {
//         try {
//             // const race = await updateSeats(vehicleId,newAvailablePlace);
//             await updateSeats();
//         } catch (err) {
//             console.error("Error fetching vehicle info", err);
//         }
//     };
//
//     const handleCancel = () => {
//         setHasChanges(false);
//     };
//
//     return (
//         <Card sx={{ mt: 4 }}>
//             <CardContent>
//                 <Typography variant="h6" gutterBottom>
//                     Gestion des places disponibles
//                 </Typography>
//                 <TableContainer component={Paper}>
//                     <Table>
//                         <TableHead>
//                             <TableRow>
//                                 <TableCell>Nom du conducteur</TableCell> {/* New column for driver’s name */}
//                                 {/*<TableCell>Numéro de place</TableCell>*/}
//                                 <TableCell>Places disponibles</TableCell>
//                             </TableRow>
//                         </TableHead>
//                         <TableBody>
//                             {places.map((place) => (
//                                 <TableRow >
//                                     <TableCell>{driver?.username || 'Chargement...'}</TableCell>
//                                     <TableCell>
//                                         <Select
//                                             value={place.availablePlaces}
//                                             onChange={(e) => handleAvailabilityChange(place.vehicleId, Number(e.target.value))}
//                                             displayEmpty
//                                         >
//                                             <MenuItem value={1}>1 place</MenuItem>
//                                             <MenuItem value={2}>2 places</MenuItem>
//                                             <MenuItem value={3}>3 places</MenuItem>
//                                             <MenuItem value={4}>4 places</MenuItem>
//                                             <MenuItem value={5}>5 places</MenuItem>
//                                             <MenuItem value={6}>6 places</MenuItem>
//                                             <MenuItem value={7}>7 places</MenuItem>
//                                             <MenuItem value={8}>8 places</MenuItem>
//                                         </Select>
//                                     </TableCell>
//                                 </TableRow>
//                             ))}
//                         </TableBody>
//                     </Table>
//                 </TableContainer>
//
//                 {hasChanges && (
//
//                             <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
//                                 <Button
//                                     variant="outlined"
//                                     color="error"
//                                     startIcon={<ClearIcon />}
//                                     onClick={handleCancel}
//                                     sx={{ mr: 2 }}
//                                 >
//                                     Annuler
//                                 </Button>
//                                 <Button
//                                     variant="contained"
//                                     color="success"
//                                     startIcon={<CheckIcon />}
//                                     onClick={(event)=>availablePlace()}
//                                 >
//                                     Confirmer
//                                 </Button>
//                             </Box>
//
//
//                 )}
//             </CardContent>
//         </Card>
//     );
// };
//
// export default PlacesManagementTable;
// import React, { useState } from 'react';
// import {
//     Box,
//     Card,
//     CardContent,
//     Typography,
//     Table,
//     TableHead,
//     TableRow,
//     TableCell,
//     TableBody,
//     TableContainer,
//     Paper,
//     Select,
//     MenuItem,
//     Button, Chip, IconButton,
// } from '@mui/material';
// import {
//     Check as CheckIcon,
//     Clear as ClearIcon,
//     Delete as DeleteIcon,
//     Edit as EditIcon,
//     EventSeat as SeatIcon
// } from '@mui/icons-material';
//
// import {getReservationByVehicle, updateSeats, useClients, useDrivers, useReservations} from '../../api';
// import { useAuth } from '../../context/AuthContext';
// import {useAvailableVehiclePlace} from "./PlacesContext";
// import {format} from "date-fns";
//
// // Composant sans props de type Driver
// const PlacesManagementTable: React.FC = () => {
//     const { availablePlaces,updateAvailablePlace,vehicleId } = useAvailableVehiclePlace();
//     // const { data: reservations = [] } = useReservations();
//     // Récupération des réservations filtrées par véhicule
//     const { data: reservations = [], isLoading, error } = getReservationByVehicle(vehicleId);
//
//     const { data: clients = [] } = useClients();
//     const { currentUser: driver } = useAuth();
//     const [hasChanges, setHasChanges] = useState(false);
//
//     const handleAvailabilityChange = ( value: number) => {
//         updateAvailablePlace( value);
//         setHasChanges(true);
//     };
//
//     const handleConfirm = async () => {
//         try {
//             // Appelle updateSeats pour chaque véhicule modifié
//
//                 await updateSeats(vehicleId,availablePlaces);
//
//             setHasChanges(false);
//         } catch (err) {
//             console.error('Erreur lors de la mise à jour des places :', err);
//         }
//     };
//     const formatDate = (dateString: string) => {
//         return format(new Date(dateString), 'PPpp');
//     };
//     const handleCancel = () => {
//
//         setHasChanges(false);
//     };
//
//     return (
//         <>
//             <Paper sx={{ p: 2 }}>
//                 <TableContainer>
//                     <Table>
//                         <TableHead>
//                             <TableRow>
//                                 <TableCell>ID</TableCell>
//                                 <TableCell>Client</TableCell>
//                                 <TableCell>Date</TableCell>
//                                 <TableCell>Destination</TableCell>
//                                 <TableCell>Places réservées</TableCell>
//                                 <TableCell>Prix</TableCell>
//                             </TableRow>
//                         </TableHead>
//                         <TableBody>
//                             {reservations.length > 0 ? (
//                                 <>
//                                     {reservations.map((reservation) => {
//                                         const client = clients.find(c => c.id === reservation.client?.id);
//
//                                         return (
//                                             <TableRow key={reservation.id}>
//                                                 <TableCell>{reservation.id}</TableCell>
//                                                 <TableCell>
//                                                     <Typography>
//                                                         {client ? client.username : '--'}
//                                                     </Typography>
//                                                 </TableCell>
//                                                 <TableCell>{reservation.date && formatDate(reservation.date)}</TableCell>
//                                                 <TableCell>{reservation.destination}</TableCell>
//                                                 <TableCell>
//                                                     <Chip
//                                                         icon={<SeatIcon />}
//                                                         label={reservation.reserved_places}
//                                                         color="primary"
//                                                         variant="outlined"
//                                                     />
//                                                 </TableCell>
//                                                 <TableCell>{reservation.price} DT</TableCell>
//                                             </TableRow>
//                                         );
//                                     })}
//
//                                     {/* Ligne de total */}
//                                     <TableRow>
//                                         <TableCell colSpan={4} align="right">
//                                             <strong>Total</strong>
//                                         </TableCell>
//                                         <TableCell>
//                                             <Chip
//                                                 icon={<SeatIcon />}
//                                                 label={reservations.reduce((sum, r) => sum + r.reserved_places, 0)}
//                                                 color="secondary"
//                                                 variant="filled"
//                                             />
//                                         </TableCell>
//                                         <TableCell>
//                                             {/*<strong>*/}
//                                             {/*    {reservations.reduce((sum, r) => sum + r.price, 0)} DT*/}
//                                             {/*</strong>*/}
//                                         </TableCell>
//                                     </TableRow>
//                                 </>
//                             ) : (
//                                 <TableRow>
//                                     <TableCell colSpan={6} align="center">
//                                         <Typography variant="body1" sx={{ py: 3 }}>
//                                             Aucune réservation trouvée
//                                         </Typography>
//                                     </TableCell>
//                                 </TableRow>
//                             )}
//                         </TableBody>
//                     </Table>
//                 </TableContainer>
//             </Paper>
//
//         </>
//
//         // <Card sx={{ mt: 4 }}>
//         //     <CardContent>
//         //         <Typography variant="h6" gutterBottom>
//         //             Gestion des reservations
//         //         </Typography>
//         //         <TableContainer component={Paper}>
//         //             <Table>
//         //                 <TableHead>
//         //                     <TableRow>
//         //                         <TableCell>Nom du conducteur</TableCell>
//         //                         <TableCell>Places disponibles</TableCell>
//         //                     </TableRow>
//         //                 </TableHead>
//         //                 <TableBody>
//         //
//         //                         <TableRow >
//         //                             <TableCell>{driver?.username || 'Chargement...'}</TableCell>
//         //                             <TableCell>
//         //                                 <Select
//         //                                     // value={place.numbrPlaces}
//         //                                     value={driver?.vehicleId}
//         //                                     onChange={(e) =>
//         //                                         handleAvailabilityChange(
//         //                                             place.vehicleId,
//         //                                             Number(e.target.value)
//         //                                         )
//         //                                     }
//         //                                     displayEmpty
//         //                                     fullWidth
//         //                                 >
//         //                                     {[...Array(8)].map((_, i) => (
//         //                                         <MenuItem key={i + 1} value={i + 1}>
//         //                                             {i + 1} place{i > 0 ? 's' : ''}
//         //                                         </MenuItem>
//         //                                     ))}
//         //                                 </Select>
//         //                             </TableCell>
//         //                         </TableRow>
//         //
//         //                 </TableBody>
//         //             </Table>
//         //         </TableContainer>
//         //
//         //         {hasChanges && (
//         //             <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
//         //                 <Button
//         //                     variant="outlined"
//         //                     color="error"
//         //                     startIcon={<ClearIcon />}
//         //                     onClick={handleCancel}
//         //                     sx={{ mr: 2 }}
//         //                 >
//         //                     Annuler
//         //                 </Button>
//         //                 <Button
//         //                     variant="contained"
//         //                     color="success"
//         //                     startIcon={<CheckIcon />}
//         //                     onClick={handleConfirm}
//         //                 >
//         //                     Confirmer
//         //                 </Button>
//         //             </Box>
//         //         )}
//         //     </CardContent>
//         // </Card>
//     );
// };
//
// export default PlacesManagementTable;

//version correcte
// import React, { useState } from 'react';
// import {
//     Box, Paper, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, Button, TextField
// } from '@mui/material';
// import { Check as CheckIcon, Clear as ClearIcon, EventSeat as SeatIcon } from '@mui/icons-material';
//
// import { updateSeats, useClients, useReservations} from '../../api';
// import { useAuth } from '../../context/AuthContext';
// import { useAvailableVehiclePlace } from "./PlacesContext";
// import { format } from "date-fns";
//
// export default  function PlacesManagementTable ()  {
//     const { availablePlaces, updateAvailablePlace, vehicleId } = useAvailableVehiclePlace();
//     console.log("vehicleId frontend =", vehicleId);
//     const { data: clients = [] } = useClients();
//     const { currentUser: driver } = useAuth();
//     const [hasChanges, setHasChanges] = useState(false);
//
//
//     const { data: reservations = [], isLoading, error } = useReservations();
//
//     const handleAvailabilityChange = (value: number) => {
//         updateAvailablePlace(value);
//         setHasChanges(true);
//     };
//
//     const handleConfirm = async () => {
//         console.log("vehicleId envoyé au backend :", vehicleId);
//         try {
//             await updateSeats(vehicleId, availablePlaces);
//             setHasChanges(false);
//         } catch (err) {
//             console.error('Erreur lors de la mise à jour des places :', err);
//         }
//     };
//
//     const handleCancel = () => {
//         setHasChanges(false);
//     };
//
//     const formatDate = (dateString: string) => format(new Date(dateString), 'PPpp');
//
//     return (
//         <Paper sx={{ p: 2 }}>
//             <Typography variant="h6" gutterBottom>Réservations du véhicule</Typography>
//             <TableContainer>
//                 <Table>
//                     <TableHead>
//                         <TableRow>
//                             <TableCell>ID</TableCell>
//                             <TableCell>Client</TableCell>
//                             <TableCell>Date</TableCell>
//                             <TableCell>Destination</TableCell>
//                             <TableCell>Places réservées</TableCell>
//                             <TableCell>Prix</TableCell>
//                         </TableRow>
//                     </TableHead>
//                     <TableBody>
//                         {isLoading ? (
//                             <TableRow>
//                                 <TableCell colSpan={6} align="center">Chargement...</TableCell>
//                             </TableRow>
//                         ) : error ? (
//                             <TableRow>
//                                 <TableCell colSpan={6} align="center" sx={{ color: 'error.main' }}>
//                                     Erreur lors du chargement des réservations
//                                 </TableCell>
//                             </TableRow>
//                         ) : reservations.length > 0 ? (
//                             <>
//                                 {reservations.map((reservation) => {
//                                     const client = clients.find(c => c.id === reservation.client?.id);
//                                     return (
//                                         <TableRow key={reservation.id}>
//                                             <TableCell>{reservation.id}</TableCell>
//                                             <TableCell>{client?.username || '--'}</TableCell>
//                                             <TableCell>{reservation.date && formatDate(reservation.date)}</TableCell>
//                                             <TableCell>{reservation.destination}</TableCell>
//                                             <TableCell>
//                                                 <Chip
//                                                     icon={<SeatIcon />}
//                                                     label={reservation.reserved_places}
//                                                     color="primary"
//                                                     variant="outlined"
//                                                     onChange={(e) =>
//                                                         handleAvailabilityChange(reservation.reserved_places)}
//                                                 />
//                                             </TableCell>
//                                             <TableCell>{reservation.price} DT</TableCell>
//                                         </TableRow>
//                                     );
//                                 })}
//                                 <TableRow>
//                                     <TableCell colSpan={4} align="right"><strong>Total</strong></TableCell>
//                                     <TableCell>
//                                         <TextField
//                                             // label={reservations.reduce((sum, r) => sum + r.reserved_places, 0)}
//                                             color="secondary"
//                                             variant="filled"
//                                             onChange={(e) => handleAvailabilityChange(parseInt(e.target.value))}
//                                         />
//                                     </TableCell>
//                                     <TableCell />
//                                     <TableCell>
//                                         {hasChanges && (
//                                             <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
//                                                 <Button
//                                                     variant="outlined"
//                                                     color="error"
//                                                     startIcon={<ClearIcon />}
//                                                     onClick={handleCancel}
//                                                     sx={{ mr: 2 }}
//                         >
//                             Annuler
//                         </Button>
//                         <Button
//                             variant="contained"
//                             color="success"
//                             startIcon={<CheckIcon />}
//                             onClick={handleConfirm}
//                         >
//                             Confirmer
//                         </Button>
//                     </Box>
//                 )}
//                                     </TableCell>
//                                 </TableRow>
//                             </>
//                         ) : (
//                             <TableRow>
//                                 <TableCell colSpan={6} align="center">
//                                     <Typography variant="body1" sx={{ py: 3 }}>
//                                         Aucune réservation trouvée
//                                     </Typography>
//                                 </TableCell>
//                             </TableRow>
//                         )}
//                     </TableBody>
//                 </Table>
//             </TableContainer>
//         </Paper>
//     );
// };



import React, {useEffect, useState} from 'react';
import {
    Box, Paper, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, Button, TextField
} from '@mui/material';
import { Check as CheckIcon, Clear as ClearIcon, EventSeat as SeatIcon } from '@mui/icons-material';

import { updateSeats, useClients, useReservations } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { useAvailableVehiclePlace } from "./PlacesContext";
import { format } from "date-fns";

export default function PlacesManagementTable({ driverId }: { driverId: number }) {
    console.log("vehicleId depuis URL =", driverId);
    const { availablePlaces, updateAvailablePlace,vehicleId} = useAvailableVehiclePlace();
    console.log("vehicleId frontend =", driverId);
    const { data: clients = [] } = useClients();
    const { currentUser: driver } = useAuth();
    const [hasChanges, setHasChanges] = useState(false);

    const { data: reservations = [], isLoading, error } = useReservations();

    // useEffect(() => {
    //     const fetchAvailablePlaces = async () => {
    //         try {
    //             const res = await fetch(`http://localhost:3000/vehicles/${vehicleId}/reservationById`);
    //             const data = await res.json();
    //             console.log('Places disponibles =', data.availablePlaces);
    //             updateAvailablePlace(data.availablePlaces);
    //         } catch (err) {
    //             console.error('Erreur lors de la récupération des places disponibles :', err);
    //         }
    //     };
    //
    //
    //     fetchAvailablePlaces();
    //
    // }, [vehicleId]);

    // ✅ Filtrage des réservations selon vehicleId
    const filteredReservations = reservations.filter(
        reservation => reservation.driver?.id === driverId
    );
    if(filteredReservations.length === 8){
        console.log("vehicle complet");
    }

    const handleAvailabilityChange = (value: number) => {
        updateAvailablePlace(value);
        setHasChanges(true);
    };

    const handleConfirm = async () => {
        console.log("vehicleId envoyé au backend :", vehicleId);
        try {
            await updateSeats(vehicleId, availablePlaces);
            setHasChanges(false);
        } catch (err) {
            console.error('Erreur lors de la mise à jour des places :', err);
        }
    };

    const handleCancel = () => {
        setHasChanges(false);
    };

    const formatDate = (dateString: string) => format(new Date(dateString), 'PPpp');

    return (
        <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>Réservations du véhicule</Typography>
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Client</TableCell>
                            <TableCell>Date</TableCell>
                            {/*<TableCell>Destination</TableCell>*/}
                            <TableCell>Places réservées</TableCell>
                            {/*<TableCell>Prix</TableCell>*/}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center">Chargement...</TableCell>
                            </TableRow>
                        ) : error ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center" sx={{ color: 'error.main' }}>
                                    Erreur lors du chargement des réservations
                                </TableCell>
                            </TableRow>
                        ) : filteredReservations.length > 0 ? (
                            <>
                                {filteredReservations.map((reservation) => {
                                    const client = clients.find(c => c.id === reservation.client?.id);
                                    return (
                                        <TableRow key={reservation.id}>
                                            <TableCell>{reservation.id}</TableCell>
                                            <TableCell>{client?.username || '--'}</TableCell>
                                            <TableCell>{reservation.date && formatDate(reservation.date)}</TableCell>
                                            {/*<TableCell>{reservation.destination}</TableCell>*/}
                                            <TableCell>
                                                <Chip
                                                    icon={<SeatIcon />}
                                                    label={reservation.reserved_places}
                                                    color="primary"
                                                    variant="outlined"
                                                />
                                            </TableCell>
                                            {/*<TableCell>{reservation.price} DT</TableCell>*/}
                                        </TableRow>
                                    );
                                })}
                                <TableRow>
                                    <TableCell colSpan={4} align="right"><strong>Total</strong></TableCell>
                                    <TableCell>
                                        <Chip
                                            icon={<SeatIcon />}
                                            label={filteredReservations.reduce((sum, r) => sum + r.reserved_places, 0)}
                                            color="primary"
                                            variant="outlined"
                                            sx={{ mr: 1 }}
                                        />
                                    </TableCell>
                                    {/*<TableCell>*/}
                                    {/*    <TextField >places</TextField>*/}
                                    {/*</TableCell>*/}

                                </TableRow>

                            </>
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} align="center">
                                    <Typography variant="body1" sx={{ py: 3 }}>
                                        Aucune réservation trouvée
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
}
