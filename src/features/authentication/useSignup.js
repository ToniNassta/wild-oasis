import { useMutation } from "@tanstack/react-query";
import { signUp as signUpApi } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useSignup() {
  const { isLoading, mutate: signup } = useMutation({
    mutationFn: ({ email, password, fullName }) =>
      signUpApi({ email, password, fullName }),

    onSuccess: () => {
      toast.success(
        "Account successfully created. Please verify the new account from the user's email address",
      );
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { isLoading, signup };
}
