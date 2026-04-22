// This file handles all login/register API calls to backend
const API_BASE_URL = "http://localhost:3000/api"; // Change to your backend URL

type RegisterPayload = {
  first_name: string;
  last_name: string;
  user_name: string;
  email: string;
  password: string;
  captcha?: string;
};

// Login function
export const loginUser = async (email, password, captcha) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/signin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: 'include', // Include cookies for session
      body: JSON.stringify({ email, password, captcha }),
    });

    const data = await response.json();

    if (response.ok) {
      // Save token to localStorage (simple storage)
      localStorage.setItem("token", data.accessToken);
      return { success: true, data };
    } else {
      return { success: false, error: data.message || "Login failed" };
    }
  } catch (error) {
    return { success: false, error: "Network error" };
  }
};

// Register function
export const registerUser = async ({ first_name, last_name, user_name, email, password, captcha }: RegisterPayload) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: 'include', // Include cookies for session
      body: JSON.stringify({ first_name, last_name, user_name, email, password, captcha }),
    });

    const data = await response.json();
console.log(data);

    if (response.ok) {
      return { success: true, data };
    } else {
      return { success: false, error: data.message || "Registration failed" };
    }
  } catch (error) {
    return { success: false, error: "Network error" };
  }
};
