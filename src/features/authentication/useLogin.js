import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login  as loginApi} from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function  useLogin(){
    const queryClient = useQueryClient()
    const navigate = useNavigate();
const {mutate : login ,isPending} =   useMutation({mutationFn: ({email ,password})=> loginApi(email,password),onSuccess: (user)=> {
//  If you only want to update a single specific query (not all that match the prefix ) manually set some data in react query 
    queryClient.setQueryData(["user"], user.user)
    navigate("/dashboard",{replace:true})
  },onError:()=>{
    toast.error("Provided email or password are incorrect")
  }
})
  return {login,isPending}
}