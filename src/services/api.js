import axios from 'axios';

const API_URL = 'http://localhost:8080/api/flights';

export const searchFlights = async (source, destination) => {
    try {
        const response = await axios.get(`${API_URL}/search`, {
            params: { source, destination }
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching flights", error);
        return [];
    }
};