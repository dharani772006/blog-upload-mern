import axios from "axios";

// Replace with your actual backend URL
const API_BASE_URL = "https://your-backend-api.com/api";

export const registerUser = async ({ email, password, username }) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/register`, {
      email,
      password,
      username,
    });

    // Return token + user info
    return response.data;
  } catch (err) {
    throw err;
  }
};