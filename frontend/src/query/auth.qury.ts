import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useNavigate } from "react-router";
import { toast } from "sonner";

import * as ApiClient from "../api/auth";

// 1. Validate authentication token
export const useValidateToken = () => {
  return useQuery({
    queryKey: ["ValidateToken"],
    queryFn: ApiClient.validateToken,
    retry: 0,
  });
};

// 2. Register user
export const useRegister = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ApiClient.registerApi,

    onSuccess: async () => {
      toast.success("Registration Successful");

      await queryClient.invalidateQueries({
        queryKey: ["ValidateToken"],
      });

      navigate("/");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });
};

// 3. Login user
export const useLogin = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ApiClient.loginApi,

    onSuccess: async () => {
      toast.success("Logged In Successfully");

      await queryClient.invalidateQueries({
        queryKey: ["ValidateToken"],
      });

      navigate("/");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });
};
