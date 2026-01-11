import axios from "axios";
const BASE_URL = "https://inventorybackend-m1z8.onrender.com/api/v1/colors/get-colors"

class Colors {
    async getColors() {
        try {
            const response = await axios.get(BASE_URL);
            return response.data;
        } catch (error) {
            console.error("Error fetching users : ", error);
            throw error;
        }
    }
}

export const colorService = new Colors();