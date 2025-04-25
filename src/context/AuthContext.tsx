import { createContext, useContext, ReactNode, useState } from "react";

interface User {
    id: number;
    name: string;
    email: string;
    vehicleNumber: number;
    phone:string;
    availableSeats:number;
    profilePhoto:string;
    role: "driver" | "passenger";
}

interface AuthContextType {
    authToken: string | null;
    currentUser: User | null;
    login: (token: string, userData: User) => void;
    logout: () => void;
    isAuthenticated: boolean;
    loading: boolean,
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [authToken, setAuthToken] = useState<string | null>(null);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    const login = (token: string, userData: User) => {
        setAuthToken(token);
        setCurrentUser(userData);
        setLoading(true);

    };

    const logout = () => {
        setAuthToken(null);
        setCurrentUser(null);
    };

    return (
        <AuthContext.Provider value={{ authToken, currentUser, login, logout, isAuthenticated: !!authToken,loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
