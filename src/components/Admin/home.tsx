import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Stack,
    Grid,
    Avatar,
    LinearProgress,
    Button,
    Card,
    CardContent,
    Divider,
    IconButton,
    Badge,
    List,
    TextField,
    Drawer,
    CssBaseline,
    Toolbar,
    ListItemIcon,
    ListItemText,
    ListItemButton,
    styled,
    useTheme,
   Menu, MenuItem
} from '@mui/material';
import {
    DirectionsCar as CarIcon,
    People as PeopleIcon,
    MonetizationOn as PaymentIcon,
    Schedule as ScheduleIcon,
    LocationOn as LocationIcon,
    Star as StarIcon,
    Notifications as NotificationsIcon,
    AccountCircle as AccountIcon,
    Dashboard as DashboardIcon,
    LocalShipping as FleetIcon,
    Receipt as BookingIcon,
    Settings as SettingsIcon,
    Menu as MenuIcon,
    ChevronLeft as ChevronLeftIcon,
    ChevronRight as ChevronRightIcon,
} from '@mui/icons-material';

import ClientsList from "./list/listClients";
import DriversList from "./list/listDrivers";
import {useNavigate} from "react-router-dom";
import ReservationsPage from "./list/reservationAdmin";
import SettingsAdmin from "./list/settingsAdmin";
import {Driver, useDrivers, useNotifications, useReservations, useVehicles} from "../../api";
import EventIcon from "@mui/icons-material/Event";
import TrajetsAdmin from "./list/TrajetsAdmin";

// Styles personnalisés
const drawerWidth = 280;

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })<{
    open?: boolean;
}>(({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create('margin', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
    ...(open && {
        transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
        }),
        marginLeft: 0,
    }),
    backgroundColor: '#f5f7fa',
    minHeight: '100vh'
}));







// Composant Dashboard
const Dashboard = ({ stats, recentBookings }: any) => {
    const { data: vehicles } = useVehicles();
    const { data: drivers = [] } = useDrivers();
    const [searchTerm, setSearchTerm] = useState('');
    const filteredVehicles = vehicles?.filter(vehicle =>
        vehicle.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicle.model.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
    <>
        <Typography variant="h4" sx={{ mb: 3 }}>Tableau de bord Transport</Typography>

        <Grid container spacing={3} sx={{ mb: 4 }}>
            {stats.map((stat: any, index: number) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                    <Card sx={{ height: '100%', borderLeft: `4px solid ${stat.color}` }}>
                        <CardContent>
                            <Stack direction="row" alignItems="center" spacing={2}>
                                <Avatar sx={{ bgcolor: `${stat.color}20`, color: stat.color }}>
                                    {stat.icon}
                                </Avatar>
                                <Box>
                                    <Typography variant="subtitle2" color="text.secondary">{stat.title}</Typography>
                                    <Typography variant="h5">{stat.value}</Typography>
                                </Box>
                            </Stack>
                            {stat.progress && (
                                <Box sx={{ mt: 2 }}>
                                    <LinearProgress variant="determinate" value={stat.progress} sx={{ height: 8, borderRadius: 4 }} />
                                </Box>
                            )}
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>

        <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
                <Paper sx={{ p: 3, mb: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                        <Typography variant="h6">Flotte de véhicules</Typography>
                        {/*<Button variant="contained" size="small">Voir tout</Button>*/}
                    </Box>
                    <Grid container spacing={3}>
                        {vehicles?.map((vehicle) => {
                            console.log(vehicle);
                            const driver = drivers.find(d=> d.id === vehicle.driver?.id) ;

                            return (
                                <Grid item xs={12} sm={6} key={vehicle.id}>
                                    <Card sx={{ height: '100%' }}>
                                        <CardContent>
                                            <Stack direction="row" spacing={2} alignItems="center">
                                                <Avatar sx={{ bgcolor: 'primary.main' }}>
                                                    <CarIcon />
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="subtitle1">{vehicle.model}</Typography>
                                                    <Typography variant="body2" color="text.secondary">{vehicle.plate}</Typography>
                                                </Box>
                                            </Stack>
                                            <Divider sx={{ my: 2 }} />
                                            <Grid container spacing={1}>
                                                <Grid item xs={6}>
                                                    <Typography variant="body2" color="text.secondary">
                                                        <LocationIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                                                        {vehicle.location}
                                                    </Typography>
                                                </Grid>
                                                {/*<Grid item xs={6}>*/}
                                                {/*    <Typography variant="body2" color="text.secondary">*/}
                                                {/*        <ScheduleIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />*/}
                                                {/*        {vehicle.status}*/}
                                                {/*    </Typography>*/}
                                                {/*</Grid>*/}
                                                <Grid item xs={6}>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Capacité: {vehicle.numbrPlaces}
                                                    </Typography>
                                                </Grid>
                                                {/*<Grid item xs={6}>*/}
                                                {/*    <Typography variant="body2">*/}
                                                {/*        <PeopleIcon fontSize="small" color="warning" sx={{ verticalAlign: 'middle', mr: 0.5 }} />*/}
                                                {/*        {driver ?  driver.username || driver.email : '--'}*/}
                                                {/*    </Typography>*/}
                                                {/*</Grid>*/}
                                            </Grid>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            );
                        })}


                    </Grid>
                </Paper>
            </Grid>

            {/*<Grid item xs={12} md={4}>*/}
            {/*    <Paper sx={{ p: 3 }}>*/}
            {/*        <Typography variant="h6" sx={{ mb: 3 }}>Dernières réservations</Typography>*/}
            {/*        <Stack spacing={2}>*/}
            {/*            {recentBookings.map((booking: any) => (*/}
            {/*                <Box key={booking.id} sx={{ p: 2, border: '1px solid #eee', borderRadius: 1 }}>*/}
            {/*                    <Typography variant="subtitle2">{booking.client}</Typography>*/}
            {/*                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>*/}
            {/*                        {booking.pickup} → {booking.destination}*/}
            {/*                    </Typography>*/}
            {/*                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>*/}
            {/*                        <Typography variant="body2">{booking.date}</Typography>*/}
            {/*                        <Typography variant="subtitle2">{booking.amount}</Typography>*/}
            {/*                    </Box>*/}
            {/*                </Box>*/}
            {/*            ))}*/}
            {/*        </Stack>*/}
            {/*    </Paper>*/}
            {/*</Grid>*/}
        </Grid>

        {/*<Paper sx={{ p: 3, mt: 3, height: 300, display: 'flex',*/}
        {/*    alignItems: 'center', justifyContent: 'center', bgcolor: '#f5f7fa' }}>*/}
        {/*    <Typography>Carte des véhicules en temps réel</Typography>*/}
        {/*</Paper>*/}
    </>
)};

// Composant principal
export default function TransportApp() {
    const theme = useTheme();
    const { data: vehicles = [] } = useVehicles();
    const { data: drivers = [] } = useDrivers();
    const {data:reservation = []} = useReservations();
    const { data: notifications = [] } = useNotifications();
    const [open, setOpen] = React.useState(true);
    const [currentView, setCurrentView] = React.useState('dashboard');
    const availableVehicles = vehicles.filter(v => v.status === 'available').length;
    const totalVehicles = vehicles.length;
    const totalDrivers = drivers.length;
    const totalReservations = reservation.length;
    const availableDrivers = drivers.filter(d => d.status === 'Available').length;
    const handleNotifMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => setNotifAnchorEl(event.currentTarget);
    const handleNotifMenuClose = () => setNotifAnchorEl(null);
    // Données mock
    const stats = [
        {
            icon: <CarIcon />,
            title: 'Véhicules disponibles',
            value: `${availableVehicles}/${totalVehicles}`,
            progress: (availableVehicles / totalVehicles) * 100,
            color: '#4caf50'
        },
        {
            icon: <PeopleIcon />,
            title: 'Chauffeurs disponibles',
            value: `${availableDrivers}/${totalDrivers}`,
            progress: totalDrivers > 0 ? (availableDrivers / totalDrivers) * 100 : 0,
            color: '#2196f3'
        },
        {
            icon: <EventIcon />,
            title: 'Reservation',
            value: `${totalReservations}`,
            // progress: totalReservations > 0 ? (availableDrivers / totalDrivers) * 100 : 0,
            color: '#2196f3'
        },

    ];
    const { data: reservations = [] } = useReservations();

    const recentBookings = [...reservations]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 3);

    //
    // const recentBookings = [
    //     { id: 1, client: 'Mohamed Amine', date: '12/05/2023', pickup: 'Aéroport CMN', destination: 'Hôtel Sofitel', amount: '350 DH' },
    //     { id: 2, client: 'Fatima Zahra', date: '11/05/2023', pickup: 'Gare ONCF', destination: 'Place Jamaa El Fna', amount: '120 DH' },
    //     { id: 3, client: 'Karim Benzema', date: '10/05/2023', pickup: 'Hôtel Hyatt', destination: 'Aéroport RAK', amount: '420 DH' }
    // ];

    const menuItems = [
        { text: 'Tableau de bord', icon: <DashboardIcon />, view: 'dashboard' },
        { text: 'Réservations', icon: <BookingIcon />, view: 'bookings' },
        { text: 'Chauffeurs', icon: <PeopleIcon />, view: 'drivers' },
        { text: 'Clients', icon: <AccountIcon />, view: 'clients' },
        { text: 'Route', icon: <FleetIcon />, view: 'route' },

        { text: 'Paramètres', icon: <SettingsIcon />, view: 'settings' }
    ];

    const renderView = () => {

        switch(currentView) {
            case 'dashboard':
                return <Dashboard stats={stats} vehicles={vehicles} recentBookings={recentBookings} />;
            case 'clients':
                return <ClientsList />;
            case 'drivers':
                return <DriversList />;
            case 'bookings' :
                return <ReservationsPage />
            case 'route':
                return <TrajetsAdmin />
            case 'settings':
                return <SettingsAdmin />;
            default:
                return <Typography variant="h4">Page non trouvée</Typography>;
        }
    };
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const openMenu = Boolean(anchorEl);
    const [notifAnchorEl, setNotifAnchorEl] = useState<null | HTMLElement>(null);


    const openNotifMenu = Boolean(notifAnchorEl);
    const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };
  const navigate = useNavigate();
    const handleLogout = () => {
        setAnchorEl(null);
        navigate('/LoginPage');
    };
    return (
        <Box sx={{ display: 'flex' }}>
            <CssBaseline />
            <Drawer
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: drawerWidth,
                        boxSizing: 'border-box',
                    },
                }}
                variant="persistent"
                anchor="left"
                open={open}
            >
                <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    p: 2,
                    borderBottom: `1px solid ${theme.palette.divider}`,
                    backgroundColor: theme.palette.primary.main,
                    color: theme.palette.primary.contrastText
                }}>
                    <CarIcon sx={{ fontSize: 40, mr: 1 }} />
                    <Typography variant="h6">Transport Louage</Typography>
                </Box>
                <List>
                    {menuItems.map((item) => (
                        <ListItemButton
                            key={item.text}
                            onClick={() => setCurrentView(item.view)}
                            selected={currentView === item.view}
                            sx={{
                                '&.Mui-selected': {
                                    backgroundColor: theme.palette.action.selected,
                                    '&:hover': {
                                        backgroundColor: theme.palette.action.selected,
                                    }
                                }
                            }}
                        >
                            <ListItemIcon sx={{ color: currentView === item.view ? theme.palette.primary.main : 'inherit' }}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText primary={item.text} />
                        </ListItemButton>
                    ))}
                </List>
            </Drawer>
            <Main open={open}>
                <Box sx={{ flexGrow: 1 }}>
                    <Box sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mb: 4,
                        p: 2,
                        bgcolor: 'background.paper',
                        borderRadius: 1,
                        boxShadow: 1
                    }}>
                        <IconButton onClick={() => setOpen(!open)}>
                            {open ? <ChevronLeftIcon /> : <ChevronRightIcon />}
                        </IconButton>

                        <Stack direction="row" spacing={2} alignItems="center">
                            <IconButton onClick={handleNotifMenuOpen}>
                                <Badge badgeContent={notifications.length} color="error">
                                    <NotificationsIcon />
                                </Badge>
                            </IconButton>
                            <Menu
                                anchorEl={notifAnchorEl}
                                open={openNotifMenu}
                                onClose={handleNotifMenuClose}
                                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                            >
                                {notifications.length > 0 ? (
                                    notifications.map((notif) => (
                                        <MenuItem key={notif.id} onClick={handleNotifMenuClose}>
                                            <ListItemText
                                                primary={notif.message}
                                                secondary={new Date(notif.date).toLocaleDateString()}
                                            />
                                        </MenuItem>
                                    ))
                                ) : (
                                    <MenuItem disabled>Aucune notification</MenuItem>
                                )}
                            </Menu>
                            <Button
                                variant="outlined"
                                startIcon={<AccountIcon />}
                                onClick={handleMenuOpen}
                            >
                                Admin
                            </Button>
                            <Menu
                                anchorEl={anchorEl}
                                open={openMenu}
                                onClose={handleMenuClose}
                                anchorOrigin={{
                                    vertical: 'bottom',
                                    horizontal: 'right',
                                }}
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                            >
                                <MenuItem onClick={handleLogout}>Déconnexion</MenuItem>
                            </Menu>
                        </Stack>
                    </Box>

                    <Box sx={{ p: 2 }}>
                        {renderView()}
                    </Box>
                </Box>
            </Main>
        </Box>
    );
}