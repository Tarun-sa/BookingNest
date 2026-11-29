import axios from "axios";
import api from "./axios";
import type { RegisterFromData, SignInType } from "../types/auth/auth.types";

export const registerApi = async (formData: RegisterFromData) => {
  try {
    const response = await api.post("users/register", formData);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || error.message);
    }
    throw error;
  }
};

export const loginApi = async (formData: SignInType) => {
  try {
    const response = await api.post("auth/login", formData);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data.message || error.message);
    }
    throw error;
  }
};

export const validateToken = async () => {
  try {
    const response = await api.get("auth/validate-token");
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error("Token Invalid");
    }
    throw error;
  }
};

export const logout = async () => {
  try {
    const response = await api.post("auth/logout");
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data.message || "Something went wrong");
    }
    throw error;
  }
};
