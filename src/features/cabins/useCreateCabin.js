import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";

export function useCreateCabin(){
const queryClient = useQueryClient(); // ✅ Get QueryClient instance

 const { mutate :createCabin, isLoading: isCreating } = useMutation({
  mutationFn: ({newCabin})=>createEditCabin(newCabin),
  onSuccess: () => {
    toast.success("Cabin added successfully.");
    queryClient.invalidateQueries({ queryKey: ["cabins"] });

  },
  onError: () => {
    toast.error( "Failed to add cabin.");
  },
});
return{ isCreating , createCabin}
}