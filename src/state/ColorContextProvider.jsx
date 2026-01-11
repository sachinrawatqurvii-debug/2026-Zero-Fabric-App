import { createContext, useContext, useState, useEffect } from "react";
import { colorService } from "../api/colors.services";

const ColorContext = createContext();
const ColorContextProvider = ({ children }) => {
    const [colors, setColors] = useState([]);
    const [loading, setLoading] = useState(false);
    const fetchColors = async () => {
        setLoading(true);
        try {
            const response = await colorService.getColors();
            setColors(response.data)
            // console.log(response.data)
        } catch (error) {
            setError("Failed to fetch color details. Please try again later.");
            console.error("Error fetching color details:", error);
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchColors();
    }, []);

    return <ColorContext.Provider value={{ colors, loading }}>
        {children}
    </ColorContext.Provider>
}

const useGlobalColorContext = () => {
    return useContext(ColorContext);
}

export { useGlobalColorContext, ColorContextProvider }