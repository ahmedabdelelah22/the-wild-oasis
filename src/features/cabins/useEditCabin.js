import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";

export function useEditCabin(){
     const queryClient = useQueryClient();
     const { mutate:editCabin, isLoading: isEditing } = useMutation({
  mutationFn: ({newCabinData,id})=>createEditCabin(newCabinData,id),
  onSuccess: () => {
    toast.success("Cabin edit successfully.");
    queryClient.invalidateQueries({ queryKey: ["cabins"] });
  },
  onError: (err) => {
    toast.error(err.message || "Failed to edit cabin.");
  },
});
return {editCabin,isEditing}
}