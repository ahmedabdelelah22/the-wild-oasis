import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";
import FormRow from "../../ui/FormRow";


function CreateCabinForm() {
  const queryClient = useQueryClient();
  const {register , handleSubmit, reset,getValues,formState: { errors }}= useForm()
     const { mutate, isLoading: isCreating } = useMutation({
  mutationFn: addCabin,
  onSuccess: () => {
    toast.success("Cabin added successfully.");
    queryClient.invalidateQueries({ queryKey: ["cabins"] });

    // 🔄 Reset the form fields
    reset();
  },
  onError: (err) => {
    toast.error(err.message || "Failed to add cabin.");
  },
});
  function onSubmit (data){
    mutate({...data,image:data.image});
  }
  function onError(errors){
    console.log(errors)
  }
  return (
    <Form onSubmit={handleSubmit(onSubmit,onError)}>
      <FormRow label="Cabin name" error={errors?.name?.message}>
        <Input type="text" id="name" disabled={isCreating} {...register("name",{required:"This filed is required"})}/>
      </FormRow>

      <FormRow label="Maximum capacity" error={errors?.maxCapacity?.message}>
        <Input type="number" id="maxCapacity" disabled={isCreating}{...register("maxCapacity",{required:"This filed is required" ,min:{
            value:1,
            message:"Capacity should be at least 1"
          }},
        )}/>
      </FormRow>

      <FormRow label="Regular price" error={errors?.regularPrice?.message}>
        <Input type="number" id="regularPrice" disabled={isCreating}{...register("regularPrice",{required:"This filed is required",min:{
            value:1,
            message:"Capacity should be at least 1"
          }})}/>
      </FormRow>

      <FormRow label="Discount" error={errors?.discount?.message}>
        <Input type="number" id="discount" disabled={isCreating} defaultValue={0} {...register("discount",{required:"This filed is required",
          validate : (value) => Number(value) <= Number(getValues("regularPrice")) || "Discount should be less than regular price "
        })}/>
      </FormRow>

      <FormRow label="Description for website" error={errors?.description?.message}>
        <Textarea type="number" id="description" disabled={isCreating} defaultValue="" {...register("description",{required:"This filed is required"})}/>
      </FormRow>

      <FormRow label="Cabin photo">
        <FileInput id="image" accept="image/*" 
        {...register("image",{required:"This filed is required"})} />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button variation="secondary" type="reset">
          Cancel
        </Button>
        <Button type="submit" disabled={isCreating}>
          {isCreating ? "Creating..." : "Add cabin"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
