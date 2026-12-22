import { useState, useEffect,createContext } from "react";
export const StoreContext = createContext(null);

const StoreContextProvider = ({ children }) => {
    const url = "https://localhost:3000";

    const [token, setToken] = useState("");
    console.log("token from storecontext", token);

    useEffect(() => {
        if (token) localStorage.setItem("token", token);
        else localStorage.removeItem("token");
    }, [token]);

    return (
        <StoreContext.Provider value={{ token, setToken, url }}>
            {children}
        </StoreContext.Provider>
    );
};

export { StoreContextProvider }; 