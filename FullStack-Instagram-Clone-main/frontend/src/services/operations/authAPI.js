import { apiConnector } from "../apiconnector";
import { toast } from "react-hot-toast";

import { authEndpoints } from "../apis";

const { SIGNUP_API, LOGIN_API } = authEndpoints;

// ================= SIGNUP =================
export const signup = async (signupData, navigate, setLoading) => {
  setLoading(true);
  const toastId = toast.loading("Creating account..."); // Better UX
  try {
    const response = await apiConnector("POST", SIGNUP_API, signupData);

    // Check if the request was successful
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not signup");
    }

    toast.success("Account created successfully");
    navigate("/login");
  } catch (error) {
    console.error("SIGNUP ERROR:", error);
    // Handle cases where server sends an error message or falls back to default
    const errorMessage = error.response?.data?.message || error.message || "Signup failed";
    toast.error(errorMessage);
  } finally {
    setLoading(false);
    toast.dismiss(toastId);
  }
};

// ================= LOGIN =================
export const login = async (loginData, navigate, setLoading) => {
  setLoading(true);
  const toastId = toast.loading("Logging in...");
  try {
    const response = await apiConnector("POST", LOGIN_API, loginData);

    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Invalid credentials");
    }

    // Store data
    // token should be stored as a plain string (not JSON stringified)
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));

    toast.success("Logged in successfully");
    navigate("/feed");
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    const errorMessage = error.response?.data?.message || error.message || "Login failed";
    toast.error(errorMessage);
  } finally {
    setLoading(false);
    toast.dismiss(toastId);
  }
};

// Backwards-compatible aliases used across the codebase
export const signUp = signup;
export const logIn = login;

// Logout helper used by components
export const logout = (navigate) => {
  try {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged out");
    navigate("/login");
  } catch (err) {
    console.error("Logout error:", err);
  }
};