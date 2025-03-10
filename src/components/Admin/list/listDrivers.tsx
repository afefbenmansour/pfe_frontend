import React from 'react';

import { List, ListItem, ListItemText, CircularProgress } from '@mui/material';
import {useDrivers} from "../../../api";

export default function DriversList() {
    const { data: drivers, isLoading, error } = useDrivers();

    if (isLoading) return <CircularProgress />;
    if (error) return <p>Error loading drivers</p>;

    return (
        <List>
            {drivers?.map((driver) => (
                <ListItem >
                    <ListItemText primary={driver.username} secondary={driver.email} />
                </ListItem>
            ))}
        </List>
    );
}
