import React from 'react';
import { Route, Routes } from 'react-router-dom';

import SignUp from './components/Client/auth/SignUp';
import SignIn from './components/Client/auth/SignIn';
import Login from './components/Login';
import SingInDriver from './components/Driver/auth/SingInDriver';
import SignUpDriver from './components/Driver/auth/SignUpDriver';
import Reservation from './components/Client/reservation';
import ResetPassword from './components/Client/auth/ResetPassword';
import PaymentCarte from './components/Client/payment/PaymentCarte';
import Payment from './components/Client/payment/Payment';
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

// Create a QueryClient instance
const queryClient = new QueryClient();

function App() {
    return (
        <QueryClientProvider
            client={queryClient}> {/* Wrap with QueryClientProvider */}
            <div>
                <Routes>
                    <Route path="client/auth/SignUp" element={<SignUp />} />
                    <Route path="client/auth/SignIn" element={<SignIn />} />
                    <Route path="/" element={<Login />} />
                    <Route path="client/reservation" element={<Reservation />} />
                    <Route path="driver/auth/SignIn" element={<SingInDriver />} />
                    <Route path="driver/auth/SignUp" element={<SignUpDriver />} />
                    <Route path="/auth/login" element={<Login />} />
                    <Route path="/client/payment/payment" element={<Payment />} />
                    <Route path="/client/payment/paymentCarte" element={<PaymentCarte />} />
                    <Route path="/client/auth/resetpassword" element={<ResetPassword />} />
                </Routes>
            </div>
        </QueryClientProvider>
);
}

export default App;
