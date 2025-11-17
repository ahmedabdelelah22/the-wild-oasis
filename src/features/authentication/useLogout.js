import {  useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {logout as logoutApi} from "../../services/apiAuth" 

export  function useLogout() {
  const  navigate = useNavigate()
    const queryClient = useQueryClient();
  const {mutate:logout , isPending} = useMutation({
  mutationFn: () => logoutApi(), // or remove token
  onSuccess: () => {
    // Clear user data from cache
    queryClient.removeQueries(['user']);
    // Optionally redirect
    navigate('/login',{replace:true});
  },
});
return{logout,isPending}
}



