// import React from 'react';
// import {
//     Container,
//     Box,
//     Typography,
//     Avatar,
//     Button,
//     Paper,
//     Dialog,
//     DialogTitle,
//     DialogContent,
//     DialogActions,
//     TextField
// } from '@mui/material';
// import { styled } from '@mui/system';
// import { useNavigate } from "react-router-dom";
// import { useClients } from "../../../api";
//
// // Styled components
// const ProfileHeader = styled(Box)(({ theme }) => ({
//     position: 'relative',
//     height: 200,
//     backgroundColor: '#3b5998',
//     color: '#fff',
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingBottom: theme.spacing(2),
// }));
//
// const ProfilePictureWrapper = styled(Box)(({ theme }) => ({
//     position: 'absolute',
//     bottom: -50,
//     display: 'flex',
//     justifyContent: 'center',
//     width: '100%',
// }));
//
// const ProfileInfo = styled(Paper)(({ theme }) => ({
//     padding: theme.spacing(3),
//     marginTop: theme.spacing(5),
//     textAlign: 'center',
// }));
//
// const ContactInfo = styled(Box)(({ theme }) => ({
//     marginTop: theme.spacing(6),
//     textAlign: 'center',
// }));
//
// const ClientProfile: React.FC = () => {
//     const navigate = useNavigate();
//     const { data: clients = [], isLoading, error } = useClients();
//
//     const [openDialog, setOpenDialog] = React.useState(false);
//     const [editedClient, setEditedClient] = React.useState({
//         username: '',
//         email: '',
//         phone: '',
//     });
//
//     if (isLoading) {
//         return (
//             <Container maxWidth="lg">
//                 <Typography variant="h6">Chargement du profil...</Typography>
//             </Container>
//         );
//     }
//
//     if (error || clients.length === 0) {
//         return (
//             <Container maxWidth="lg">
//                 <Typography variant="h6" color="error">
//                     Erreur lors du chargement des données du client.
//                 </Typography>
//             </Container>
//         );
//     }
//
//     // const client = clients[0];
//     const client = clients.find(c => c.id === client.id);
//
//     if (!client) {
//         return (
//             <Container maxWidth="lg">
//                 <Typography variant="h6" color="error">
//                     Client non trouvé
//                 </Typography>
//             </Container>
//         );
//     }
//     const { username, email, phone } = client;
//
//     const handleOpenDialog = () => {
//         setEditedClient({ username, email, phone });
//         setOpenDialog(true);
//     };
//
//     const handleCloseDialog = () => {
//         setOpenDialog(false);
//     };
//
//     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         setEditedClient(prev => ({
//             ...prev,
//             [e.target.name]: e.target.value,
//         }));
//     };
//
//     const handleSave = () => {
//
//         console.log("Enregistrement :", editedClient);
//         setOpenDialog(false);
//     };
//
//     return (
//         <Container maxWidth="lg">
//             <ProfileHeader>
//                 <Box
//                     component="img"
//                     // src={coverImage}
//                     alt="Image de couverture"
//                     sx={{
//                         position: 'absolute',
//                         width: '100%',
//                         height: '100%',
//                         objectFit: 'cover',
//                         top: 0,
//                         left: 0,
//                         zIndex: 0
//                     }}
//                 />
//                 <ProfilePictureWrapper>
//                     <Avatar
//                         alt={username}
//                         // src={avatarImage}
//                         sx={{
//                             width: 100,
//                             height: 100,
//                             border: 2,
//                             borderColor: '#fff',
//                             zIndex: 1
//                         }}
//                     />
//                 </ProfilePictureWrapper>
//                 <Typography variant="h4" sx={{ zIndex: 1 }}>
//                     {username}
//                 </Typography>
//             </ProfileHeader>
//
//             <ContactInfo>
//                 <Typography variant="h6" gutterBottom>
//                     {email}
//                 </Typography>
//                 <Typography variant="body1">
//                     {phone}
//                 </Typography>
//             </ContactInfo>
//
//             <ProfileInfo>
//                 <Button
//                     variant="contained"
//                     sx={{ marginTop: 2 }}
//                     fullWidth
//                     onClick={handleOpenDialog}
//                 >
//                     Modifier le profil
//                 </Button>
//             </ProfileInfo>
//
//             {/* Boîte de dialogue de modification */}
//             <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
//                 <DialogTitle>Modifier le profil</DialogTitle>
//                 <DialogContent>
//                     <TextField
//                         margin="dense"
//                         label="Nom d'utilisateur"
//                         name="username"
//                         fullWidth
//                         value={editedClient.username}
//                         onChange={handleChange}
//                     />
//                     <TextField
//                         margin="dense"
//                         label="Email"
//                         name="email"
//                         fullWidth
//                         value={editedClient.email}
//                         onChange={handleChange}
//                     />
//                     <TextField
//                         margin="dense"
//                         label="Téléphone"
//                         name="phone"
//                         fullWidth
//                         value={editedClient.phone}
//                         onChange={handleChange}
//                     />
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={handleCloseDialog}>Annuler</Button>
//                     <Button onClick={handleSave} variant="contained" color="primary">
//                         Enregistrer
//                     </Button>
//                 </DialogActions>
//             </Dialog>
//         </Container>
//     );
// };
//
// export default ClientProfile;
import React from 'react';
import {
    Container,
    Box,
    Typography,
    Avatar,
    Button,
    Paper,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField
} from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate, useParams } from "react-router-dom";
import { useClients } from "../../../api";
import {useAuth} from "../../../context/AuthContext";

// Styled components
const ProfileHeader = styled(Box)(({ theme }) => ({
    position: 'relative',
    height: 200,
    backgroundColor: '#3b5998',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: theme.spacing(2),
}));

const ProfilePictureWrapper = styled(Box)(({ theme }) => ({
    position: 'absolute',
    bottom: -50,
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
}));

const ProfileInfo = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(3),
    marginTop: theme.spacing(5),
    textAlign: 'center',
}));

const ContactInfo = styled(Box)(({ theme }) => ({
    marginTop: theme.spacing(6),
    textAlign: 'center',
}));

const ClientProfile: React.FC = () => {
    const navigate = useNavigate();
    const { data: clients = [], isLoading, error } = useClients();
    const { currentUser: client, logout } = useAuth();
    const [openDialog, setOpenDialog] = React.useState(false);
    const [editedClient, setEditedClient] = React.useState({
        username: '',
        email: '',
        phone: '',
    });

    if (isLoading) {
        return (
            <Container maxWidth="lg">
                <Typography variant="h6">Chargement du profil...</Typography>
            </Container>
        );
    }

    if (error) {
        return (
            <Container maxWidth="lg">
                <Typography variant="h6" color="error">
                    Erreur lors du chargement des données du client.
                </Typography>
            </Container>
        );
    }

    // Trouver le client correspondant à l'ID dans l'URL
    // const client = clients.find(c => c.id === client.id);

    if (!client) {
        return (
            <Container maxWidth="lg">
                <Typography variant="h6" color="error">
                    Client non trouvé
                </Typography>
            </Container>
        );
    }

    const { username, email, phone } = client;

    const handleOpenDialog = () => {
        setEditedClient({ username, email, phone });
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEditedClient(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSave = () => {
        // Ici, vous devriez implémenter la logique pour sauvegarder les modifications
        // par exemple en appelant une API de mise à jour
        console.log("Enregistrement :", editedClient);
        setOpenDialog(false);
    };

    return (
        <Container maxWidth="lg">
            <ProfileHeader>
                <Box
                    component="img"
                    // src={coverImage}
                    alt="Image de couverture"
                    sx={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        top: 0,
                        left: 0,
                        zIndex: 0
                    }}
                />
                <ProfilePictureWrapper>
                    <Avatar
                        alt={username}
                        // src={avatarImage}
                        sx={{
                            width: 100,
                            height: 100,
                            border: 2,
                            borderColor: '#fff',
                            zIndex: 1
                        }}
                    />
                </ProfilePictureWrapper>
                <Typography variant="h4" sx={{ zIndex: 1 }}>
                    {username}
                </Typography>
            </ProfileHeader>

            <ContactInfo>
                <Typography variant="h6" gutterBottom>
                    {email}
                </Typography>
                <Typography variant="body1">
                    {phone}
                </Typography>
            </ContactInfo>

            <ProfileInfo>
                <Button
                    variant="contained"
                    sx={{ marginTop: 2 }}
                    fullWidth
                    onClick={handleOpenDialog}
                >
                    Modifier le profil
                </Button>
            </ProfileInfo>

            {/* Boîte de dialogue de modification */}
            <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
                <DialogTitle>Modifier le profil</DialogTitle>
                <DialogContent>
                    <TextField
                        margin="dense"
                        label="Nom d'utilisateur"
                        name="username"
                        fullWidth
                        value={editedClient.username}
                        onChange={handleChange}
                    />
                    <TextField
                        margin="dense"
                        label="Email"
                        name="email"
                        fullWidth
                        value={editedClient.email}
                        onChange={handleChange}
                    />
                    <TextField
                        margin="dense"
                        label="Téléphone"
                        name="phone"
                        fullWidth
                        value={editedClient.phone}
                        onChange={handleChange}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>Annuler</Button>
                    <Button onClick={handleSave} variant="contained" color="primary">
                        Enregistrer
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default ClientProfile;