import React from "react";
import { useForm, Controller } from "react-hook-form";
import { Container, TextField, Button, Typography, Box, Paper, InputAdornment } from "@mui/material";
import PersonIcon from '@mui/icons-material/Person';
import AddCardIcon from '@mui/icons-material/AddCard';
import DateRangeIcon from '@mui/icons-material/DateRange';
import LockIcon from '@mui/icons-material/Lock';

export default function Payment() {
    const {
        handleSubmit,
        control,
        formState: { errors },
    } = useForm();

    const onSubmit = (data: any) => {
        console.log("Payment made:", data);
        alert("Payment successful!");
    };

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ padding: 4, mt: 5, textAlign: "center" }}>
                <Typography variant="h5" gutterBottom>
                    Secure Payment
                </Typography>

                <form onSubmit={handleSubmit(onSubmit)}>

                    <Box mb={2}>
                        <Controller
                            name="name"
                            control={control}
                            rules={{ required: "Name is required" }}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Cardholder Name"
                                    fullWidth
                                    error={!!errors.name}
                                    helperText={errors.name?.message as string}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <PersonIcon />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            )}
                        />
                    </Box>

                    <Box mb={2}>
                        <Controller
                            name="cardNumber"
                            control={control}
                            rules={{
                                required: "Card number is required",
                                pattern: {
                                    value: /^[0-9]{16}$/,
                                    message: "Invalid card number"
                                }
                            }}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Card Number"
                                    fullWidth
                                    error={!!errors.cardNumber}
                                    helperText={errors.cardNumber?.message as string}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <AddCardIcon />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            )}
                        />
                    </Box>

                    <Box mb={2}>
                        <Controller
                            name="expiration"
                            control={control}
                            rules={{
                                required: "Expiration date is required",
                                pattern: {
                                    value: /^(0[1-9]|1[0-2])\/\d{2}$/,
                                    message: "Format MM/YY required"
                                }
                            }}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Expiration Date (MM/YY)"
                                    fullWidth
                                    error={!!errors.expiration}
                                    helperText={errors.expiration?.message as string}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <DateRangeIcon />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            )}
                        />
                    </Box>

                    <Box mb={2}>
                        <Controller
                            name="cvv"
                            control={control}
                            rules={{
                                required: "CVV is required",
                                pattern: {
                                    value: /^[0-9]{3}$/,
                                    message: "Invalid CVV"
                                }
                            }}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="CVV"
                                    fullWidth
                                    type="password"
                                    error={!!errors.cvv}
                                    helperText={errors.cvv?.message as string}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <LockIcon />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            )}
                        />
                    </Box>

                    <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
                        Pay
                    </Button>

                </form>
            </Paper>
        </Container>
    );
};
