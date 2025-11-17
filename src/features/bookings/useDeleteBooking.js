import {  useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBooking as deleteBookingApi } from "../../services/apiBookings";
import toast from "react-hot-toast";

export function useDeleteBooking(){
       const queryClient = useQueryClient();
  
const {isLoading : isDeleting, mutate:deleteBooking} = useMutation({
    mutationFn:deleteBookingApi,
    onSuccess :()=>{
      toast.success("Cabin deleted successfully.");
      queryClient.invalidateQueries({
        queryKey : ["Bookings"]
      })
    },
    onError: (err) => {
       toast.error(err?.message || "Failed to delete the cabin.");}
  })

  return { isDeleting , deleteBooking}
  }