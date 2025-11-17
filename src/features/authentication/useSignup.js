import { useMutation } from "@tanstack/react-query";
import { signup as signupApi } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useSignup() {
 const {mutate: signup , isPending} = useMutation({
      mutationFn: ({ fullName, email, password }) =>
      signupApi(fullName, email, password),
       
      onSuccess: () => {
       toast.success("user added successfully.");
      },
    //   onError: (err) => {
    //   toast.error(err.message || "Signup failed. Please try again.");
    // },
 })
  return {signup , isPending}
}
