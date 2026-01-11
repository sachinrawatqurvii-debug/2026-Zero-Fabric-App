import axios from "axios";

// const BASE_URL = "http://localhost:4000/api/v1/zero-inventory";
const BASE_URL = "https://inventorybackend-m1z8.onrender.com/api/v1/zero-inventory";

class ZeroInventoryServices {
    async addFabricNumbers(payload) {
        try {
            const response = await axios.post(`${BASE_URL}/add-fabric-numbers`, payload);
            return response.data;
        } catch (error) {
            console.log("Failed to add fabric numbers to database :: error :: ", error);
            throw error;
        }
    }

    async updateFabricNumber(id, updateData) {
        const payload = { id, data: updateData };
        try {
            const response = await axios.post(`${BASE_URL}/update-fabric-number`, payload);
            return response.data;
        } catch (error) {
            console.log("Failed to update fabric number :: error :: ", error);
            throw error;
        }
    }

    async deleteFabricNumber(id) {
        try {
            const response = await axios.post(`${BASE_URL}/delete-fabric-number`, { id });
            return response.data;
        } catch (error) {
            console.error("Failed to delete fabric number :: error :: ", error);
            throw error;
        }
    }

    async getFabricNumberList() {
        try {
            const response = await axios.get(`${BASE_URL}/get-fabric-numbers`);
            return response.data;
        } catch (error) {
            console.error("Failed to fetching fabric list :: error :: ", error);
            throw error;
        }
    }

    async getFabricDetailsByFabricNumber(fabricNumber) {
        try {
            const response = await axios.post(`${BASE_URL}/get-fabric-number-details`, fabricNumber);
            return response.data;
        } catch (error) {
            console.error("Failed to fetching fabric details :: error ::  ", error);
            throw error;
        }
    }

    async addLog(data) {
        try {
            const response = await axios.post(`${BASE_URL}/add`, data);
            return response.data;
        } catch (error) {
            console.error("Failed to create log :: error :: ", error);
            throw error;
        }
    }

    async deleteLog(id) {
        try {
            const response = await axios.post(`${BASE_URL}/delete`, { id });
            return response.data;
        } catch (error) {
            console.error("Failed to delete log :: error :: ", error);
            throw error;
        }
    }

    async getLogs() {
        try {
            const response = await axios.get(`${BASE_URL}/get`);
            return response.data;
        } catch (error) {
            console.error("Failed to fetching logs :: error :: ", error);
            throw error;
        }
    }
}

const zeroInventoryServices = new ZeroInventoryServices();
export default zeroInventoryServices;
