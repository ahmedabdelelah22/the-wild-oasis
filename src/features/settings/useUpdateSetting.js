import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateSetting as updateSettingApi} from "../../services/apiSettings";

export function useUpdateSetting(){
     const queryClient = useQueryClient();
     const { mutate:updateSetting, isLoading: isUpdating } = useMutation({
  mutationFn: updateSettingApi,
  onSuccess: () => {
    toast.success("setting edit successfully.");
    queryClient.invalidateQueries({ queryKey: ["settings"] });
  },
  onError: (err) => {
    toast.error(err.message || "Failed to edit setting.");
  },
});
return {updateSetting,isUpdating}
}