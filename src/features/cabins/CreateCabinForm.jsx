import { useForm } from "react-hook-form";
import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import FormRow from "../../ui/FormRow";
import { useCreateCabin } from "./useCreateCabin";
import { useEditCabin } from "./useEditCabin";

// cabinToEdit => sometimes values will actully not exists for this make this empty by default 
function CreateCabinForm({cabinToEdit = {} , onCloseModal}) {
  const {isCreating , createCabin }= useCreateCabin()
  const {isEditing , editCabin}= useEditCabin()
  // editId => id 
  // editValues => all other Values;
const {id : editId , ...editValues} = cabinToEdit;
const isEditSession = Boolean(editId)

  const {register , handleSubmit, reset,getValues,formState: { errors }}= useForm({
    defaultValues : isEditSession ? editValues : {},
  })

const isWorking = isCreating || isEditing;


  function onSubmit (data){
    const image = typeof data.image === "string"? data.image:data.image[0]
    if(isEditSession)editCabin({newCabinData : {...data,image},id:editId},
      {
    onSuccess: () => {
      reset();
      onCloseModal?.()
    }
  }
    );
    else createCabin(
  { newCabin: { ...data, image } }, 
  {
    onSuccess: () => {
      reset();
      onCloseModal?.()
    }
  }
);
  }



  function onError(errors){
    console.log(errors)
  }



  return (
    <Form onSubmit={handleSubmit(onSubmit,onError)}>
      <FormRow label="Cabin name" error={errors?.name?.message}>
        <Input type="text" id="name" disabled={isWorking} {...register("name",{required:"This filed is required"})}/>
      </FormRow>

      <FormRow label="Maximum capacity" error={errors?.maxCapacity?.message}>
        <Input type="number" id="maxCapacity" disabled={isWorking}{...register("maxCapacity",{required:"This filed is required" ,min:{
            value:1,
            message:"Capacity should be at least 1"
          }},
        )}/>
      </FormRow>

      <FormRow label="Regular price" error={errors?.regularPrice?.message}>
        <Input type="number" id="regularPrice" disabled={isWorking}{...register("regularPrice",{required:"This filed is required",min:{
            value:1,
            message:"Capacity should be at least 1"
          }})}/>
      </FormRow>

      <FormRow label="Discount" error={errors?.discount?.message}>
        <Input type="number" id="discount" disabled={isWorking} defaultValue={0} {...register("discount",{required:"This filed is required",
          validate : (value) => Number(value) <= Number(getValues("regularPrice")) || "Discount should be less than regular price "
        })}/>
      </FormRow>

      <FormRow label="Description for website" error={errors?.description?.message}>
        <Textarea type="number" id="description" disabled={isWorking} defaultValue="" {...register("description",{required:"This filed is required"})}/>
      </FormRow>

      <FormRow label="Cabin photo">
        <FileInput id="image" accept="image/*" 
        {...register("image",{required: isEditSession ? false : "This filed is required"})} />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button variation="secondary" type="reset" onClick={()=>onCloseModal?.()}>
          Cancel
        </Button>
        <Button type="submit" disabled={isWorking}>
          {isEditSession ? "Edit Cabin" : "Add cabin"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
