import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as ApiClient from "../api/auth";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const SignOutButton = () => {
  const navigate = useNavigate();
  const queryClient=useQueryClient()

  const mutation = useMutation({
    mutationFn: ApiClient.logout,
    onSuccess: () => {
      toast.success("Signed Out Successfully");
      queryClient.invalidateQueries({
        queryKey:["ValidateToken"]
      })
      navigate("/sign-in");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSignOut = () => {
    mutation.mutate();
  };

  return (
    <div>
      <button
        onClick={handleSignOut}
        className="rounded-md cursor-pointer bg-white hover:bg-gray-300 text-black p-2 font-medium"
      >
        Sign out
      </button>
    </div>
  );
};

export default SignOutButton;
