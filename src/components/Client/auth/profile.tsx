import React from 'react';
import { Container, Box, Typography, Avatar, Button, Grid, Paper } from '@mui/material';
import { styled } from '@mui/system';
import {useNavigate} from "react-router-dom";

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
    const [profileData, setProfileData] = React.useState({
        firstName: 'Jean',
        lastName: 'Dupont',
        email: 'jean.dupont@example.com',
        phone: '0123456789',
        bio: 'Développeur passionné par la technologie et l\'innovation.',
        coverImage: 'https://via.placeholder.com/1200x400.png?text=Image+de+Couverture',
        avatarImage: 'https://via.placeholder.com/100.png?text=J',
    });
    const navigate = useNavigate();
const handleClickSettings = () =>{
    navigate("/settings");
}
    return (
        <Container maxWidth="lg">
            {/* Header with cover image */}
            <ProfileHeader>
                <Box
                    component="img"
                    src={profileData.coverImage}
                    alt="Cover"
                    sx={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <ProfilePictureWrapper>
                    <Avatar
                        alt={`${profileData.firstName} ${profileData.lastName}`}
                        src={profileData.avatarImage}
                        sx={{ width: 100, height: 100, border: 2, borderColor: '#fff' }}
                    />
                </ProfilePictureWrapper>
                <Typography variant="h4">{`${profileData.firstName} ${profileData.lastName}`}</Typography>
            </ProfileHeader>

            {/* Contact Info under the avatar */}
            <ContactInfo>
                <Typography variant="h6" gutterBottom>
                    {profileData.email}
                </Typography>
                <Typography variant="body1">
                    {profileData.phone}
                </Typography>
            </ContactInfo>

            {/* Profile Info */}
            <ProfileInfo>

                <Button variant="contained" sx={{ marginTop: 2 }} fullWidth onClick={handleClickSettings}>
                    Modifier le profil
                </Button>
            </ProfileInfo>
        </Container>
    );
};

export default ClientProfile;