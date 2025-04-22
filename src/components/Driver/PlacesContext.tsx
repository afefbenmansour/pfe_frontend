import React, { createContext, useState, useContext, ReactNode } from 'react';

// Définir le type des données des places
interface Place {
    vehicleId: number;
    driverName: string;
    availableSeats: number;
}

interface PlacesContextType {
    places: Place[];
    updatePlace: (id: number, value: number) => void;
}

// Créer un contexte pour gérer l'état des places
const PlacesContext = createContext<PlacesContextType | undefined>(undefined);

// Hook personnalisé pour accéder au contexte
export const usePlaces = () => {
    const context = useContext(PlacesContext);
    if (!context) {
        throw new Error("usePlaces must be used within a PlacesProvider");
    }
    return context;
};

// Provider pour entourer l'application et gérer l'état global des places
export const PlacesProvider = ({ children }: { children: ReactNode }) => {
    const [places, setPlaces] = useState<Place[]>([
        { vehicleId: 1, driverName: 'Afef', availableSeats: 4 },
    ]);

    // Fonction pour mettre à jour le nombre de places disponibles
    const updatePlace = (vehicleId: number, value: number) => {
        setPlaces((prevPlaces) =>
            prevPlaces.map((place) =>
                place.vehicleId === vehicleId ? { ...place, availableSeats: value } : place
            )
        );
    };

    return (
        <PlacesContext.Provider value={{ places, updatePlace }}>
            {children}
        </PlacesContext.Provider>
    );
};
