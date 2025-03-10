import React, { useEffect, useState } from 'react';

import { List, ListItem, ListItemText, CircularProgress } from '@mui/material';
import {useUsers} from "../../../api";

export default function UsersList() {
    const { data: users, isLoading, error } = useUsers(); // Utilisation correcte du hook

    if (isLoading) return <CircularProgress />;
    if (error) return <p>Error loading users</p>;

    return (
        <List>
            {users?.map((user) => (
                <ListItem >
                    <ListItemText primary={user.username} secondary={user.email} />
                </ListItem>
            ))}
        </List>
    );
}
