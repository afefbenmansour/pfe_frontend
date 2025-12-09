import {useQuery, useQueryClient, UseQueryOptions} from "@tanstack/react-query";
import { useMutation } from '@tanstack/react-query';
const API_USERS = "http://localhost:3000/users";
const API_ADMINS = "http://localhost:3000/admin";
const API_CLIENTS = "http://localhost:3000/clients";
const API_DRIVERS = "http://localhost:3000/drivers";
const API_VEHICLES = "http://localhost:3000/vehicles";
const API_RESERVATION="http://localhost:3000/reservations";
const API_RESERVATION_RESTED="http://localhost:3000/reservations/restedPlaces";
const API_RESERVE='http://localhost:3000/availability/reserve';
const API_DRIVERS_RESERVATION="http://localhost:3000/availability/vehicleId/available-places";
const API_ALL='http://localhost:3000/reservations/all';
// const API_ROUTE='http://localhost:3000/routes';
const API_ROUTES='http://localhost:3000/routes';



type User = {
    id: number;
    username: string;
    email: string;
    phone: string;
    password: string;
    role: string;
    vehicleId:number;
    // vehicle:{
    //     id:number;
    //     numbrPlaces:number;
    // }
    availablePlaces:number;
    routeId:number;
};


type Admin = User & { role: "admin" };
export type Client = User & { role: "client" };
export type Driver = User & { role: "driver", vehicle:{id:number, numbrPlaces:number, vehicleNumber:number}, status:string, availablePlaces:number, reserved_places:number,totalPlaces:number , route:{id:number, destination:string}};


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
type CreateAdmin = {
    username: string;
    email: string;
    password: string;
    phone: string;
    vehicleId: number;
    routeId: number;
    availablePlaces: number;
    role:"admin";
}
export function useCreateAdmin() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (admin: CreateAdmin) => {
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

export function useChangeAdminPassword() {
    return useMutation({
        mutationFn: async ({ adminId, currentPassword, newPassword }: {
            adminId: string;
            currentPassword: string;
            newPassword: string;
        }) => {
            const response = await fetch(`http://localhost:3000/admin/${adminId}/change-password`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ currentPassword, newPassword }),
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || "Erreur lors du changement de mot de passe");
            }

            return response.json();
        }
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
type CreateClients = {
    username: string;
    email: string;
    password: string;
    phone: string;
    vehicleId: number;
    routeId: number;
    availablePlaces: number;
    role:"client";
}

export function useCreateClient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newClient: CreateClients) => {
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

            queryClient.invalidateQueries({ queryKey: ['client'] });
        },
        onError: (error) => {
            console.error('Erreur lors de la création du client:', error);
        },
    });
}

export function useUpdateClient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, updatedData }: { id: number; updatedData: Partial<Client> }) => {
            const response = await fetch(`${API_CLIENTS}/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedData),
            });

            if (!response.ok) throw new Error("Erreur lors de la mise à jour du client");
            return response.json();
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["clients"] }),
        onError: (error) => console.error("Erreur lors de la mise à jour du client:", error),
    });
}


export function useDeleteClient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (clientId: number) => {
            const response = await fetch(`${API_CLIENTS}/${clientId}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error("Erreur lors de la suppression du client");
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["clients"] });
        },
        onError: (error) => {
            console.error("Erreur lors de la suppression :", error);
        },
    });
}



// =========================== DRIVERS =========================== //

export function useDrivers() {
    return useQuery<Driver[]>({
        queryKey: ["drivers"],
        queryFn: async () => {
            const response = await fetch(API_DRIVERS);
            if (!response.ok) throw new Error("Erreur lors de la récupération des chauffeurs");

            const data = await response.json();
            console.log("Liste des drivers récupérés :", data);
            return data;
        },
    });
}
type CreateDrivers = {
    username: string;
    email: string;
    password: string;
    phone: string;
    availablePlaces:number;
    vehicleId: number;
    // routeId: number;
    role:"driver";
}
export function useCreateDriver() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (driver: CreateDrivers) => {
            const response = await fetch(API_DRIVERS, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(driver),
            });


            const data = await response.json();

            console.log("Response status:", response.status);
            console.log("Response body:", data);

            if (!response.ok) throw new Error("Erreur lors de la création du chauffeur");

            return data;
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["drivers"] }),

        onError: (error) => {
            console.error('Erreur lors de la création du driver:', error);
        },
    });
}
export function useUpdateDriver() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, updatedData }: { id: number; updatedData: Partial<Driver> }) => {
            const response = await fetch(`${API_DRIVERS}/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedData),
            });

            if (!response.ok) throw new Error("Erreur lors de la mise à jour du driver");
            return response.json();
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["drivers"] }),
        onError: (error) => console.error("Erreur lors de la mise à jour du driver:", error),
    });
}


export function useDeleteDriver() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (driverId: number) => {
            const response = await fetch(`${API_DRIVERS}/${driverId}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error("Erreur lors de la suppression du driver");
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["drivers"] });
        },
        onError: (error) => {
            console.error("Erreur lors de la suppression :", error);
        },
    });
}



//===========================availableSeat=======================//
export const getAvailableSeats = async (routeId: number): Promise<number> => {
    try {
        const response = await fetch(`http://localhost:3000/client/available-seats/${routeId}`);

        if (!response.ok) {
            throw new Error('Failed to fetch available seats');
        }

        const data = await response.json();
        return data; // La réponse est attendue comme un nombre de places disponibles
    } catch (error) {
        console.error('Error fetching available seats:', error);
        throw error;
    }
};

export const getReservationByVehicle = async (vehicleId: number):Promise<number> => {
    try {
        const response = await fetch(`http://localhost:3000/vehicles/${vehicleId}/reservationById`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',

            }
        });

        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Erreur lors de la récupération des places:", error);
        throw error;
    }
};




export const fetchPlacesAvailable = async (vehicleId:number) => {
    try {
        const response = await fetch(`http://localhost:3000/reservations/${vehicleId}/restedPlaces`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',

            }
        });

        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Erreur lors de la récupération des places:", error);
        throw error;
    }
};

export const getAvailablePlaces = async () => {
    try {
        const response = await fetch('/reservation/restedPlaces');
        if (!response.ok) {
            throw new Error('Erreur lors de la récupération des places disponibles');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Erreur de fetch:', error);
        throw error;
    }
};


// export function updateSeats() {
//     const queryClient = useQueryClient();
//
//     return useMutation({
//         mutationFn: async ({ id, updatedData }: { id: number; updatedData: Partial<Client> }) => {
//             const response = await fetch(`${API_CLIENTS}/${id}`, {
//                 method: "PUT",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(updatedData),
//             });
//
//             if (!response.ok) throw new Error("Erreur lors de la mise à jour du client");
//             return response.json();
//         },
//         onSuccess: () => queryClient.invalidateQueries({ queryKey: ["clients"] }),
//         onError: (error) => console.error("Erreur lors de la mise à jour du client:", error),
//     });
// }
export const getVehiclePlace = async (vehicleId:number) => {
    try {
        const response = await fetch(`http://localhost:3000/availability/${vehicleId}/available-places`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',

            }
        });

        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Erreur lors de la récupération des places:", error);
        throw error;
    }
};
export const updateSeats = async (id: number, numbrPlaces: number): Promise<void> => {
    try {
        const response = await fetch(`http://localhost:3000/vehicles/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ numbrPlaces: numbrPlaces }),
        });

        if (!response.ok) {
            throw new Error('Failed to update seats');
        }
    } catch (error) {
        console.error('Error updating seats:', error);
        throw error;
    }
};







// export const updateSeats = async (vehicleId: number, newAvailableSeats: number): Promise<void> => {
//     try {
//         // const response = await fetch(`${API_VEHICLES}/${vehicleId}`, {
//         const response = await fetch(`http://localhost:3000/drivers/${driverId}`, {
//
//             method: 'PATCH',
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify({ availableSeats: newAvailableSeats }),
//         });
//
//         if (!response.ok) {
//             throw new Error('Failed to update seats');
//         }
//     } catch (error) {
//         console.error('Error updating seats:', error);
//         throw error;
//     }
// };

//==============================Route==============================//
// export async function useCreateRoute(departure: string, destination: string) {
//     const response = await fetch(API_ROUTE, {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ departure, destination }),
//     });
//
//     if (!response.ok) {
//         throw new Error('Erreur lors de la création de la route');
//     }
//
//     const data = await response.json();
//     return data;
// }
type CreateRoutes = {
    departure: string;
    destination: string;
    // role:'admin'


}
// export function useCreateRoute() {
//     const queryClient = useQueryClient();
//
//     return useMutation({
//         mutationFn: async (route: CreateRoutes) => {
//             const response = await fetch(API_ROUTE, {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(route),
//             });
//
//
//             const data = await response.json();
//
//
//             if (!response.ok) throw new Error("Erreur lors de la création du route");
//
//             return data;
//         },
//         onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin"] }),
//
//         onError: (error) => {
//             console.error('Erreur lors de la création du route:', error);
//         },
//     });
// }
export const useRoutes = () => {
    return useQuery({
        queryKey: ['routes'],
        queryFn: async (): Promise<Route[]> => {
            const res = await fetch(API_ROUTES);
            if (!res.ok) throw new Error("Erreur lors du chargement des routes");
            return res.json();
        }
    });
};
export function useCreateRoute() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (routeData: { departure: string; destination: string; price:number }) => {
            const response = await fetch(API_ROUTES, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({
                    departure: routeData.departure,
                    destination: routeData.destination
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Erreur lors de la création du trajet");
            }

            return await response.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["routes"] });
        },
        onError: (error) => {
            console.error('Erreur création trajet:', error);
            throw error; // Propager l'erreur pour la gérer dans le composant
        },
    });
}
export async function fetchRoutes() {
    const response = await fetch('http://localhost:3000/routes', {
        method: 'GET',
    });

    if (!response.ok) {
        throw new Error('Erreur lors du chargement des trajets');
    }

    return await response.json();
}

// export function useUpdateRoute() {
//     const queryClient = useQueryClient();
//
//     return useMutation({
//         mutationFn: async ({ id, updatedData }: { id: number; updatedData: Partial<Route> }) => {
//             const response = await fetch(`http://localhost:3000/routes/${id}`, {
//                 method: "PUT",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(updatedData),
//             });
//
//             if (!response.ok) throw new Error("Erreur lors de la mise à jour du routes");
//             return response.json();
//         },
//         onSuccess: () => queryClient.invalidateQueries({ queryKey: ["routes"] }),
//         onError: (error) => console.error("Erreur lors de la mise à jour du routes:", error),
//     });
// }
export async function updateRoute(
  id: number,
  departure: string,
  destination: string,
  price: number,
) {
  const response = await fetch(`http://localhost:3000/routes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ departure, destination, price }),
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la mise à jour du trajet");
  }

  return await response.json(); // Retourne le trajet mis à jour {id, departure, destination}
}


export const updateVehicleDestination = async (vehicleId: number, newDestination: string) => {
    try {
        const response = await fetch(`http://localhost:3000/vehicles/${vehicleId}/location`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ location: newDestination }),
        });

        if (!response.ok) {
            throw new Error('Échec de la mise à jour de la destination');
        }

        return await response.json();
    } catch (error) {
        console.error('Error updating vehicle destination:', error);
        throw error;
    }
};

export async function deleteRoute(id: number) {
    const response = await fetch(`http://localhost:3000/routes/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error('Erreur lors de la suppression du trajet');
    }

    return { id };
}


export const getRouteInfo = async (routeId: number) => {
    const response = await fetch(`/api/routes/${routeId}`); // Remplacez par l'URL correcte de votre API
    if (!response.ok) {
        throw new Error('Failed to fetch route info');
    }
    return response.json(); // Renvoie les données de la route
};


//=======================notification======================//

type Notifications = {
    id: number;
    message:string;
    date:Date;
    clientId:number;
}





export function useAccept() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (notificationId: number) => {
            const response = await fetch(`http://localhost:3000/accept/${notificationId}` ,{
                method: "POST",
                headers: { "Content-Type": "application/json" },
            });

            const data = await response.json();

            if (!response.ok) throw new Error("Erreur lors de l'acceptation de la notification");

            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications"] });
        },
        onError: (error) => {
            console.error('Erreur lors de l\'acceptation de la notification:', error);
        },
    });
}

export function useRefuse() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (notificationId: number) => {
            const response = await fetch(`http://localhost:3000/refuse/${notificationId}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
            });

            const data = await response.json();

            if (!response.ok) throw new Error("Erreur lors de l'acceptation de la notification");

            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications"] });
        },
        onError: (error) => {
            console.error('Erreur lors de l\'acceptation de la notification:', error);
        },
    });
}


export function useAcceptClient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (notificationId: number) => {
            const response = await fetch(`http://localhost:3000/acceptclient/${notificationId}` ,{
                method: "POST",
                headers: { "Content-Type": "application/json" },
            });

            const data = await response.json();

            if (!response.ok) throw new Error("Erreur lors de l'acceptation de la notification");

            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications"] });
        },
        onError: (error) => {
            console.error('Erreur lors de l\'acceptation de la notification:', error);
        },
    });
}

export function useRefuseClient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (notificationId: number) => {
            const response = await fetch(`http://localhost:3000/refusclient/${notificationId}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
            });

            const data = await response.json();

            if (!response.ok) throw new Error("Erreur lors de l'acceptation de la notification");

            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications"] });
        },
        onError: (error) => {
            console.error('Erreur lors de l\'acceptation de la notification:', error);
        },
    });
}
// export const notificationAccept = async (
//     userId: number,
//     message: string
// ): Promise<void> => {
//     try {
//         const response = await fetch(`http://localhost:3000/acceptclient`, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify({ userId, message }),
//         });
//
//         if (!response.ok) {
//             throw new Error('Failed to send notification');
//         }
//     } catch (error) {
//         console.error('Error sending notification:', error);
//         throw error;
//     }
// };
export const notification = async (
    userId: number,
    message: string
): Promise<void> => {
    try {
        const response = await fetch('http://localhost:3000/notifications', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userId, message }),
        });

        if (!response.ok) {
            throw new Error('Failed to send notification');
        }
    } catch (error) {
        console.error('Error sending notification:', error);
        throw error;
    }
};


export const notificationAccept = async (
    notificationId: number,
    message: string
): Promise<void> => {
    try {
        const response = await fetch(`http://localhost:3000/accept/${notificationId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ notificationId, message }),
        });

        if (!response.ok) {
            throw new Error('Failed to send notification');
        }
    } catch (error) {
        console.error('Error sending notification:', error);
        throw error;
    }
};

export function useNotifications() {
    return useQuery({
        queryKey: ["notifications"],
        queryFn: async (): Promise<Notifications[]> => {
            const response = await fetch("http://localhost:3000/notifications");
            if (!response.ok) throw new Error("Erreur lors de la récupération des notifications");
            return response.json();
        },
    });
}
export function useNotificationsAccept() {
    return useQuery({
        queryKey: ["accept"],
        queryFn: async (): Promise<Notifications[]> => {
            const response = await fetch("http://localhost:3000/accept");
            if (!response.ok) throw new Error("Erreur lors de la récupération des notifications");
            return response.json();
        },
    });
}
export function useNotificationsRefus() {
    return useQuery({
        queryKey: ["refus"],
        queryFn: async (): Promise<Notifications[]> => {
            const response = await fetch("http://localhost:3000/refuse");
            if (!response.ok) throw new Error("Erreur lors de la récupération des notifications");
            return response.json();
        },
    });
}




//===================Reservation===================//


export interface ReservationDetails {
    id: number;
    driver: {
        id: number;
        firstName: string;
        lastName: string;
        phone: string;
        rating?: number;
    };
    vehicle: {
        id: number;
        model: string;
        color: string;
        licensePlate: string;
    };
    route: {
        id: number;
        name: string;
        departure: string;
        destination: string;
        departureTime: string;
        arrivalTime: string;
        date: string;
    };
    status: string;
    price: number;
    seatsReserved: number;
}

export async function fetchReservationDetails(reservationId: number): Promise<ReservationDetails> {
    const response = await fetch(`http://localhost:3000/reservations/${reservationId}`);

    if (!response.ok) {
        throw new Error('Failed to fetch reservation details');
    }

    return response.json();
}

export async function cancelReservation(reservationId: number): Promise<void> {
    const response = await fetch(`/api/reservations/${reservationId}/cancel`, {
        method: 'POST',
    });

    if (!response.ok) {
        throw new Error('Failed to cancel reservation');
    }
}

export interface Route {
    id: number;
    departure: string;
    destination: string;
    price:number;

}
// export type Reservation = {
//     id: number;
//     date:Date;
//     price: number;
//     status: 'confirmed' | 'pending' | 'cancelled';
//     destination: string;
//     reserved_place: string;
//     client:{
//         id:number,
//         name:string,
//         phone:string,
//     }
//     driver:{
//         id:number,
//         name:string,
//     }
//     route: Route;
//     vehicleId: number;
// };





export interface Reservation {
    id: number;
    status: 'confirmed' | 'pending' | 'cancelled';
    date: string;
    price: number;
    destination: string;
    reserved_places: number;
    driver:{
        id: number;
        username: string;
    }
    client: {
        id: number;
        username: string;
        phone?: string;
    };
    vehicle: {
        id: number;
        numbrPlaces:number;
        vehicleNumber:number;
        driver?: {
            id: number;
            name: string;
        };
    };

}

export const getAllReservations = async (): Promise<Reservation[]> => {
    try {
        const response = await fetch(API_ALL, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();

        return data.map((reservation: any) => ({
            id: reservation.id,
            status: reservation.status,
            date: reservation.date,
            price: reservation.price,
            destination: reservation.destination,
            reserved_places: reservation.reserved_place,
            client: {
                id: reservation.client?.id || 0,
                username: reservation.clientName || 'Inconnu',
            },
            vehicle: {
                id: reservation.vehicle?.id || 0,
                driver: reservation.vehicle?.driver
                    ? { id: reservation.vehicle.driver.id, name: reservation.vehicle.driver.name }
                    : undefined,
            },
            route: reservation.route
                ? {
                    id: reservation.route.id,
                    departure: reservation.route.departure,
                    destination: reservation.route.destination
                }
                : undefined,
        }));
    } catch (error) {
        console.error('Erreur lors de la récupération des réservations:', error);
        throw error;
    }
};


// export const useReservations = () => {
//     return useQuery<Reservation[], Error>({
//         queryKey: ['reservations'],
//         queryFn: getAllReservations,
//         staleTime: 5 * 60 * 1000,
//         retry: (failureCount, error) => {
//
//             if (error.message.includes('401')) {
//                 return true;
//             }
//             return failureCount < 3;
//         },
//
//     });
// };

// Optionnel: Ajout des mutations pour modifier les réservations
// export const useUpdateReservation = () => {
//     return useMutation({
//         mutationFn: async (updatedReservation: Partial<Reservation> & { id: number }) => {
//             const response = await fetch(`${RESERVATIONS_ENDPOINT}/${updatedReservation.id}`, {
//                 method: 'PATCH',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Authorization': `Bearer ${localStorage.getItem('token')}`
//                 },
//                 body: JSON.stringify(updatedReservation)
//             });
//             if (!response.ok) throw new Error('Échec de la mise à jour');
//             return response.json();
//         }
//     });
// };
export function useUpdateReservation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, updatedData }: { id: number; updatedData: Partial<Driver> }) => {
            const response = await fetch(`${API_RESERVATION}/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedData),
            });

            if (!response.ok) throw new Error("Erreur lors de la mise à jour du reservation");
            return response.json();
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["reservations"] }),
        onError: (error) => console.error("Erreur lors de la mise à jour du reservation:", error),
    });
}





export function useDeleteReservation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (reservationId: number) => {
            const response = await fetch(`${API_RESERVATION}/${reservationId}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error("Erreur lors de la suppression du reservation");
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["reservations"] });
        },
        onError: (error) => {
            console.error("Erreur lors de la suppression :", error);
        },
    });
}




export const useReservations = () => {
    return useQuery({
        queryKey: ['reservations'],
        queryFn: async (): Promise<Reservation[]> => {
            const res = await fetch(API_RESERVATION);
            if (!res.ok) throw new Error("Erreur lors du chargement des réservations");
            return res.json();
        }
    });
};

export const useAllReservations = () => {
    return useQuery({
        queryKey: ['reservations'],
        queryFn: async (): Promise<Reservation[]> => {
            const res = await fetch(API_ALL);
            if (!res.ok) throw new Error("Erreur lors du chargement des réservations");
            return res.json();
        }
    });
};


// export type CreateReservation = {
//     status: string;
//     date: Date;
//     price: number;
//     reserved_place: number;
// };
//
// export function useCreateReservation() {
//     const queryClient = useQueryClient();
//
//     return useMutation({
//         mutationFn: async (newReservation: CreateReservation) => {
//             const response = await fetch(API_RESERVATION, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify(newReservation),
//             });
//             if (!response.ok) {
//                 throw new Error('Erreur lors de la création du reservation');
//             }
//             return response.json();
//         },
//         onSuccess: () => {
//
//             queryClient.invalidateQueries({ queryKey: ['reservation'] });
//         },
//         onError: (error) => {
//             console.error('Erreur lors de la création du reservation:', error);
//         },
//     });
// }
//






export const reservePlaces = async (
    clientId: number,
    vehicleId: number,
    reserved_places: number,
    driverId: number,
    destination: string,
    price: number
) => {
    const response = await fetch('http://localhost:3000/availability/reserve', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            clientId,
            vehicleId,
            reserved_places,
            driverId,
            destination,
            price
        }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Échec de la réservation');
    }

    return response.json();
};


interface ReservePlacesDto {
    clientId: number;
    vehicleId: number;
    reserved_places: number;
    totalPlaces:number;
    destination:string;
}

export const createReservation = async (data: {
    date: Date;
    totalPlaces: number;
    clientId: number;
    driverId: number;
    vehicleId: number;
    destination:string;
    reserved_places: number;
    status: string
}) => {
    const reserveDto: ReservePlacesDto = {
        clientId: data.clientId,
        vehicleId: data.vehicleId ,
        reserved_places: data.reserved_places,
        totalPlaces: data.totalPlaces,
        destination:data.destination,


    };

    const response = await fetch(API_RESERVATION, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(reserveDto),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Reservation failed');
    }

    return await response.json();
};

async function fetchData<T>(url: string): Promise<T> {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Erreur lors de la récupération des données: ${response.statusText}`);
    }
    return response.json();
}





//============================Vehicle=====================//
export type Vehicle = {
    id: number;
    model: string;
    brand:string;
    plate: string;
    status: string;
    location: string;
    numbrPlaces: number;
    driverId:number;
    driver:{
        id:number;
        username:string;
    }
};
export function useVehicles() {
    return useQuery({
        queryKey: ["vehicles"],
        queryFn: async (): Promise<Vehicle[]> => {
            const response = await fetch(API_VEHICLES);
            if (!response.ok) throw new Error("Erreur lors de la récupération des véhicules");
            return response.json();
        },
    });
}

type CreateVehicle = {
    model: string;
    brand: string;
    plate: string;
    numbrPlaces: number;
    status:string;
    location: string;
    vehicleNumber:number;
    // driverId:number;
};

export function useCreateVehicle() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (vehicle: CreateVehicle) => {
            const response = await fetch("http://localhost:3000/vehicles", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(vehicle),
            });

            if (!response.ok) throw new Error("Erreur lors de la création du véhicule");
            return response.json();
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["vehicles"] }),
        onError: (error) => console.error("Erreur lors de la création du véhicule:", error),
    });
}


// export const fetchVehicleAvailability = async (vehicleId: number): Promise<number> => {
//     const data = await fetchData<{ availablePlaces: number }>(`http://localhost:3000/availability/available-places`);
//     return data.availablePlaces;
// };
export const fetchVehicleAvailability = async (vehicleId: number) => {
    // const res = await fetch(`http://localhost:3000/availability/${vehicleId}/available-places`);
    const res = await fetch(`http://localhost:3000/availability/${vehicleId}/available-places`);
    if (!res.ok) {
        const message = await res.text();
        throw new Error(`Erreur ${res.status}: ${message}`);
    }
    const data = await res.json();
    return data.availablePlaces;
};


// export const fetchVehicleAvailability = async (vehicleId: number): Promise<number> => {
//     const response = await fetch(`/availability/${vehicleId}/available-places`);
//     if (!response.ok) throw new Error("Failed to fetch availability");
//     const data = await response.json();
//     return data.availablePlaces;
// };