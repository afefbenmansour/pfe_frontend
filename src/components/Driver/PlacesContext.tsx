import React, {createContext, useState, useContext, ReactNode, useEffect} from 'react';
import {getReservationByVehicle, getVehiclePlace} from "../../api";

// Définir le type des données des places
interface Place {
    vehicleId: number;
    driverName: string;
    numbrPlaces: number;

}

interface PlacesContextType {
    availablePlaces: number;
    updateAvailablePlace: (value:number) => void;
    vehicleId: number;
}


const AvailableVehiclePlacesContext = createContext<PlacesContextType | undefined>(undefined);


export const useAvailableVehiclePlace = () => {
    const context = useContext(AvailableVehiclePlacesContext);
    if (!context) {
        throw new Error("usePlaces must be used within a PlacesProvider");
    }
    return context;
};


export const AvailableVehiclePlaceProvider = ({ children, vehicleId }: { children: ReactNode , vehicleId:number}) => {
    const [availablePlaces, setAvailablePlaces] = useState<number>(0);

   useEffect(() => {
         // getVehiclePlace(vehicleId).then((places)=>{
       // getReservationByVehicle(vehicleId).then((places)=>{
       //     setAvailablePlaces(places);
       // });
         },[])


    const updateAvailablePlace = ( value: number) => {
      setAvailablePlaces(value);
    };

    return (
        <AvailableVehiclePlacesContext.Provider value={{availablePlaces, updateAvailablePlace,vehicleId }}>
            {children}
        </AvailableVehiclePlacesContext.Provider>
    );
};
