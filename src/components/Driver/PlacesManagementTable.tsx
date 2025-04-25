import React, { useState } from 'react';
import {
    Box,
    Card,
    CardContent,
    Typography,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    TableContainer,
    Paper,
    Select,
    MenuItem,
    Button,
} from '@mui/material';
import { Check as CheckIcon, Clear as ClearIcon } from '@mui/icons-material';
import { usePlaces } from './PlacesContext';
import {updateSeats} from "../../api";


// Composant pour gérer la modification des places disponibles
interface PlacesManagementTableProps {
    driverName: string;
    vehicleId: number;
    newAvailablePlace: number;
    // onConfirmChange: (newSeats: number) => void;
}

const PlacesManagementTable: React.FC<PlacesManagementTableProps> = ({ driverName, vehicleId, newAvailablePlace }) => {
    const { places, updatePlace } = usePlaces();
    const [hasChanges, setHasChanges] = useState(false);
    console.log(places)
    const handleAvailabilityChange = (id: number, value: number) => {
        updatePlace(id, value);
        setHasChanges(true);
    };

    const availablePlace = async () => {
        try {
            // const race = await updateSeats(vehicleId,newAvailablePlace);
            await updateSeats(vehicleId,newAvailablePlace);
        } catch (err) {
            console.error("Error fetching vehicle info", err);
        }
    };

    const handleCancel = () => {
        setHasChanges(false);
    };

    return (
        <Card sx={{ mt: 4 }}>
            <CardContent>
                <Typography variant="h6" gutterBottom>
                    Gestion des places disponibles
                </Typography>
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Nom du conducteur</TableCell> {/* New column for driver’s name */}
                                {/*<TableCell>Numéro de place</TableCell>*/}
                                <TableCell>Places disponibles</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {places.map((place) => (
                                <TableRow key={place.vehicleId}>
                                    <TableCell>{place.driverName}</TableCell>
                                    <TableCell>
                                        <Select
                                            value={place.availableSeats}
                                            onChange={(e) => handleAvailabilityChange(place.vehicleId, Number(e.target.value))}
                                            displayEmpty
                                        >
                                            <MenuItem value={1}>1 place</MenuItem>
                                            <MenuItem value={2}>2 places</MenuItem>
                                            <MenuItem value={3}>3 places</MenuItem>
                                            <MenuItem value={4}>4 places</MenuItem>
                                            <MenuItem value={5}>5 places</MenuItem>
                                            <MenuItem value={6}>6 places</MenuItem>
                                            <MenuItem value={7}>7 places</MenuItem>
                                            <MenuItem value={8}>8 places</MenuItem>
                                        </Select>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                {hasChanges && (

                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                                <Button
                                    variant="outlined"
                                    color="error"
                                    startIcon={<ClearIcon />}
                                    onClick={handleCancel}
                                    sx={{ mr: 2 }}
                                >
                                    Annuler
                                </Button>
                                <Button
                                    variant="contained"
                                    color="success"
                                    startIcon={<CheckIcon />}
                                    onClick={(event)=>availablePlace()}
                                >
                                    Confirmer
                                </Button>
                            </Box>


                )}
            </CardContent>
        </Card>
    );
};

export default PlacesManagementTable;
