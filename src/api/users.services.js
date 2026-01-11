import axios from "axios";
const BASE_URL = "https://fastapi.qurvii.com/getUsers";

class Users {
    async getUsers() {
        try {
            const response = await axios.get(BASE_URL);
            return response.data;
        } catch (error) {
            console.error("Error fetching users : ", error);
            throw error;
        }
    }
}

export const userService = new Users();