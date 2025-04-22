import React from "react";
import {
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Button,
    Typography
} from "@mui/material";

interface DeleteReservationDialogProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void; // Fonction pour annuler la réservation
}

const DeleteReservationDialog: React.FC<DeleteReservationDialogProps> = ({ open, onClose, onConfirm }) => {

    const handleConfirm = () => {
        onConfirm(); // Appeler la fonction pour annuler la réservation
        onClose(); // Fermer le dialogue après confirmation
    };

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>Annuler la Réservation</DialogTitle>
            <DialogContent>
                <Typography variant="body1">
                    Êtes-vous sûr de vouloir annuler cette réservation ?
                </Typography>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="secondary">
                    Fermer
                </Button>
                <Button onClick={handleConfirm} color="primary">
                    Annuler la réservation
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default DeleteReservationDialog;
