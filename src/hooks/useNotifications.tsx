import {useEffect, useState} from "react";
import {useAuth} from "../context/AuthContext";


export function useNotifications() {
    const [notifications, setNotifications] = useState<any[]>([]);
    const { authToken } = useAuth();

    useEffect(() => {
        if (!authToken) return;

        const interval = setInterval(async () => {
            try {
                const response = await fetch('http://votre-api/notifications', {
                    headers: {
                        Authorization: `Bearer ${authToken}`,
                    },
                });
                const data = await response.json();
                setNotifications(data);
            } catch (error) {
                console.error('Error fetching notifications', error);
            }
        }, 5000);

        return () => clearInterval(interval);
    }, [authToken]);

    return { notifications };
}