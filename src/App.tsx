import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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

const queryClient = new QueryClient();

export default function App() {
    return (
        <QueryClientProvider client={queryClient}>

                <Routes>
                    {/* Auth Routes */}
                    <Route path="/client/auth/signup" element={<SignUp />} />
                    <Route path="/client/auth/signin" element={<SignIn />} />
                    <Route path="/client/auth/resetpassword" element={<ResetPassword />} />
                    <Route path="/driver/auth/signin" element={<SignInDriver />} />
                    <Route path="/driver/auth/signup" element={<SignUpDriver />} />

                    {/* Main Routes */}
                    <Route path="/home" element={<Home />} />
                    <Route path="/users" element={<UsersList />} />
                    <Route path="/clients" element={<ClientsList />} />
                    <Route path="/drivers" element={<DriversList />} />

                    {/* Login Route */}
                    <Route path="/" element={<Login />} />

                    {/* Client Specific Routes */}
                    <Route path="/client/reservation" element={<Reservation />} />
                    <Route path="/client/payment/payment" element={<Payment />} />
                    <Route path="/client/payment/paymentCarte" element={<PaymentCarte />} />

                </Routes>

        </QueryClientProvider>
    );
}
