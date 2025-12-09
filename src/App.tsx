import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import SignUp from './components/Client/auth/SignUp';
import SignIn from './components/Client/auth/SignIn';
import Login from './components/Login';
import SignUpDriver from './components/Driver/auth/SignUpDriver';
import Reservation from './components/Client/reservation';
import ResetPassword from './components/Client/auth/ResetPassword';
import PaymentCarte from './components/Client/payment/PaymentCarte';
import Payment from './components/Client/payment/Payment';
import Home from './components/Admin/home';
import UsersList from './components/Admin/list/listUsers';
import ClientsList from './components/Admin/list/listClients';
import DriversList from './components/Admin/list/listDrivers';
import SignInDriver from "./components/Driver/auth/SingInDriver";
import Profile from "./components/Client/auth/profile";
import DriverHome from "./components/Driver/driverHome";
import ResetPasswordConfirm from "./components/Client/auth/ResetPasswordConfirm";
import ForgotPassword from "./components/Client/auth/ForgotPassword";
import Availability from "./components/Driver/availability";
import {AuthProvider} from "./context/AuthContext";
import LoginPage from "./components/Admin/auth/LoginPage";
import ViewReservation from "./components/Driver/Consulter";
import Consulte from "./components/Driver/Consulter";
import SettingsProfile from "./components/Client/auth/SettingsProfile";
import SignUpAdmin from "./components/Admin/auth/SignUpAdmin";



const queryClient = new QueryClient();

export default function App() {
    return (
        <QueryClientProvider client={queryClient}>
           <AuthProvider>
            {/*<PlacesProvider >*/}
                <Routes>
                    {/* Auth Routes */}
                    <Route path="/client/auth/signup" element={<SignUp />} />
                    <Route path="/client/auth/signin" element={<SignIn />} />
                    <Route path="/client/payment/payment" element={<Payment />} />
                    <Route path="/client/payment/paymentCarte" element={<PaymentCarte />} />
                    <Route path="/client/auth/resetPassword" element={<ResetPassword />} />
                    <Route path="/client/auth/resetPasswordConfirm" element={<ResetPasswordConfirm />} />
                    <Route path="/client/auth/forgotPassword" element={<ForgotPassword />} />


                    <Route path="/driver/auth/resetpassword" element={<ResetPassword />} />
                    <Route path="/driver/auth/signIn" element={<SignInDriver />} />
                    <Route path="/driver/auth/signUp" element={<SignUpDriver />} />
                    <Route path="/driver/auth/home" element={<DriverHome />} />
                    <Route path="/driver/auth/resetPasswordConfirm" element={<ResetPasswordConfirm />} />
                    <Route path="/driver/auth/forgotPassword" element={<ForgotPassword />} />

                    {/* Main Routes */}
                    <Route path="/home" element={<Home />} />
                    <Route path="/users" element={<UsersList />} />
                    <Route path="/clients" element={<ClientsList />} />
                    <Route path="/drivers" element={<DriversList />} />
                    <Route path="/loginPage" element={<LoginPage />} />
                    <Route path="/signup" element={<SignUpAdmin />} />

                    {/* Login Route */}
                    <Route path="/" element={<Login />} />
                    <Route path="/reservation" element={<Reservation />} />
                    <Route path="/availability" element={<Availability />} />

                    <Route path="/profile" element={<Profile />} />
                    <Route path="/settings" element={<SettingsProfile />} />

                </Routes>
            {/*</PlacesProvider>*/}
           </AuthProvider>
        </QueryClientProvider>
    );
}
