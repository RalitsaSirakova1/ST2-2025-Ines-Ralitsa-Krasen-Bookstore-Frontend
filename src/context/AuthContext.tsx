import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
} from "react";
import type { ReactNode } from "react";
import { getUserFromToken } from "../api/auth";

interface AuthContextType {
    token: string | null;
    user: { id: number; sub: string; role: string } | null;
    loggedIn: boolean;
    isAdmin: boolean;
    login: (token: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
    token: null,
    user: null,
    loggedIn: false,
    isAdmin: false,
    login: () => {},
    logout: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [token, setToken] = useState<string | null>(localStorage.getItem("token"));
    const [user, setUser] = useState<{ id: number; sub: string; role: string } | null>(
        token ? getUserFromToken() : null
    );

    const handleLogin = useCallback((newToken: string) => {
        localStorage.setItem("token", newToken);
        setToken(newToken);
        setUser(getUserFromToken());
    }, []);

    const handleLogout = useCallback(() => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
    }, []);

    // Keep token in sync across tabs or after refresh
    useEffect(() => {
        const stored = localStorage.getItem("token");
        if (stored && stored !== token) {
            setToken(stored);
            setUser(getUserFromToken());
        }
    }, [token]);

    const loggedIn = !!token;
    const isAdmin = user?.role === "admin";

    return (
        <AuthContext.Provider
            value={{
                token,
                user,
                loggedIn,
                isAdmin,
                login: handleLogin,
                logout: handleLogout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
