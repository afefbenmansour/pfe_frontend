import {useQuery, useQueryClient} from "@tanstack/react-query";
import { useMutation } from '@tanstack/react-query';
const API_USERS = "http://localhost:3000/users";
const API_ADMINS = "http://localhost:3000/admins";
const API_CLIENTS = "http://localhost:3000/clients";
const API_DRIVERS = "http://localhost:3000/drivers";


type User = {
    // id: string;
    username: string;
    email: string;
    phone: string;
    password: string;
    role: string;
};


type Admin = User & { role: "admin" };
type Client = User & { role: "client" };
type Driver = User & { role: "driver" };

// =========================== USERS =========================== //
export function useUsers() {
    return useQuery({
        queryKey: ["users"],
        queryFn: async (): Promise<User[]> => {
            const response = await fetch(API_USERS);
            if (!response.ok) throw new Error("Erreur lors de la récupération des utilisateurs");
            return response.json();
        },
    });
}

export function useCreateUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (user: Omit<User, "id">) => {
            const response = await fetch(API_USERS, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(user),
            });

            if (!response.ok) throw new Error("Erreur lors de la création de l'utilisateur");
            return response.json();
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
    });
}

// =========================== ADMINS =========================== //
export function useAdmins() {
    return useQuery({
        queryKey: ["admins"],
        queryFn: async (): Promise<Admin[]> => {
            const response = await fetch(API_ADMINS);
            if (!response.ok) throw new Error("Erreur lors de la récupération des administrateurs");
            return response.json();
        },
    });
}

export function useCreateAdmin() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (admin: Omit<Admin, "id">) => {
            const response = await fetch(API_ADMINS, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(admin),
            });

            if (!response.ok) throw new Error("Erreur lors de la création de l'administrateur");
            return response.json();
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admins"] }),
    });
}

// =========================== CLIENTS =========================== //
export function useClients() {
    return useQuery({
        queryKey: ["clients"],
        queryFn: async (): Promise<Client[]> => {
            const response = await fetch(API_CLIENTS);
            if (!response.ok) throw new Error("Erreur lors de la récupération des clients");
            return response.json();
        },
    });
}


export function useCreateClient() {
    const queryClient = useQueryClient();

    return useMutation<Response, Error, User>({
        mutationFn: async (newClient: User) => {
            const response = await fetch(API_CLIENTS, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newClient),
            });
            if (!response.ok) {
                throw new Error('Erreur lors de la création du client');
            }
            return response.json();
        },
        onSuccess: () => {
            // Invalider la requête des clients pour rafraîchir les données
            queryClient.invalidateQueries({ queryKey: ['client'] });
        },
        onError: (error) => {
            console.error('Erreur lors de la création du client:', error);
        },
    });
}
// =========================== DRIVERS =========================== //
export function useDrivers() {
    return useQuery({
        queryKey: ["drivers"],
        queryFn: async (): Promise<Driver[]> => {
            const response = await fetch(API_DRIVERS);
            if (!response.ok) throw new Error("Erreur lors de la récupération des chauffeurs");
            return response.json();
        },
    });
}

export function useCreateDriver() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (driver: Omit<Driver, "id">) => {
            const response = await fetch(API_DRIVERS, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(driver),
            });

            if (!response.ok) throw new Error("Erreur lors de la création du chauffeur");
            return response.json();
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["drivers"] }),
    });
}
