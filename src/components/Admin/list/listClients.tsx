import React  from 'react';

import { List, ListItem, ListItemText, CircularProgress } from '@mui/material';
import {useClients} from "../../../api";


export default function ClientsList() {
    const { data: clients, isLoading, error } = useClients();

    if (isLoading) return <CircularProgress />;
    if (error) return <p>Error loading clients</p>;

    return (
        <List>
            {clients?.map((client) => (
                <ListItem >
                    <ListItemText primary={client.username} secondary={client.email} />
                </ListItem>
            ))}
        </List>
    );
}
