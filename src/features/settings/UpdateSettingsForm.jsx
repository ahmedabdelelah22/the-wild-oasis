import Form from '../../ui/Form';
import FormRow from '../../ui/FormRow';
import Input from '../../ui/Input';
import Spinner from '../../ui/Spinner';
import { useSettings } from './useSettings';
import { useUpdateSetting } from './useUpdateSetting';

function UpdateSettingsForm() {
  const {isLoading,settings:{
    minBookingLength,
    maxBookingLength,
    maxGuestsPerBooking,
    breakFastPrice
  }={}}= useSettings()
  const {isUpdating , updateSetting}= useUpdateSetting()
  function handleUpdate (e,filed){
    const {value} = e.target; 
    console.log(value)
    if(!value)return;
   updateSetting({[filed]:value})
  }
  if(isLoading) return <Spinner />
  return (
    <Form>
      <FormRow label='Minimum nights/booking'>
        <Input disabled={isUpdating} type='number' id='min-nights' defaultValue={minBookingLength} onBlur={(e)=> handleUpdate(e,"minBookingLength")}/>
      </FormRow>
      <FormRow label='Maximum nights/booking'>
        <Input disabled={isUpdating} type='number' id='max-nights' defaultValue={maxBookingLength} onBlur={(e)=> handleUpdate(e,"maxBookingLength")}/>
      </FormRow>
      <FormRow label='Maximum guests/booking'>
        <Input disabled={isUpdating} type='number' id='max-guests' defaultValue={maxGuestsPerBooking} onBlur={(e)=> handleUpdate(e,"maxGuestsPerBooking")}/>
      </FormRow>
      <FormRow label='Breakfast price'>
        <Input disabled={isUpdating} type='number' id='breakfast-price' defaultValue={breakFastPrice} onBlur={(e)=> handleUpdate(e,"breakFastPrice")}/>
      </FormRow>
    </Form>
  );
}

export default UpdateSettingsForm;
