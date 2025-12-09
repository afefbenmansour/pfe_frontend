import {createContext, useContext, ReactNode, useState, useEffect} from "react";

export interface User {
    id: number;
    username: string;
    name:string;
    email: string;
    // vehicleNumber: number;
    phone:string;
    availablePlaces:number;
    routeId: number;
    profilePhoto:string;
    role: "driver"| "client"| "admin";
    vehicleId: number;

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

    // const login = (token: string, userData: User) => {
    //     setAuthToken(token);
    //     setCurrentUser(userData);
    //     setLoading(false);
    // };
    const login = (token: string, userData: User) => {
        // localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(userData));
        setAuthToken(token);
        setCurrentUser(userData);
        setLoading(false);
    };

    // const logout = () => {
    //     setAuthToken(null);
    //     setCurrentUser(null);
    //     setLoading(true);
    // };
    const logout = () => {
        // localStorage.removeItem('authToken');
        // localStorage.removeItem('userData');
        setAuthToken(null);
        setCurrentUser(null);
        setLoading(false);
    };
    useEffect(() => {
        const token = localStorage.getItem('authToken');
        const userData = localStorage.getItem('userData');
        if (token && userData) {
            setAuthToken(token);
            setCurrentUser(JSON.parse(userData));
        }
        setLoading(false);
    }, []);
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
