import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Modal from "./Modal";
import Button from "./Button";
import Input from "./Input";

// export default function BookingDateFilter() {
//   const [showInputs, setShowInputs] = useState(false);
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [searchParams, setSearchParams] = useSearchParams();

//   function handleToggle() {
//     setShowInputs((prev) => !prev);
//   }

//   function handleApply() {
//     if (from) searchParams.set("from", from);
//     else searchParams.delete("from");

//     if (to) searchParams.set("to", to);
//     else searchParams.delete("to");

//     setSearchParams(searchParams);
//     setShowInputs(false);
//   }

//   function handleClear() {
//     searchParams.delete("from");
//     searchParams.delete("to");
//     setSearchParams(searchParams);
//     setFrom("");
//     setTo("");
//   }

//   return (
//     <div style={{ marginBottom: "1rem" }}>
//       <button onClick={handleToggle}>
//         {showInputs ? "Cancel" : "Filter by Date"}
//       </button>

//       {showInputs && (
//         <div style={{ marginTop: "0.5rem" }}>
//           <label>
//             From:{" "}
//             <input
//               type="date"
//               value={from}
//               onChange={(e) => setFrom(e.target.value)}
//             />
//           </label>

//           <label style={{ marginLeft: "1rem" }}>
//             To:{" "}
//             <input
//               type="date"
//               value={to}
//               onChange={(e) => setTo(e.target.value)}
//             />
//           </label>

//           <button onClick={handleApply} style={{ marginLeft: "1rem" }}>
//             Apply
//           </button>
//           <button onClick={handleClear} style={{ marginLeft: "0.5rem" }}>
//             Clear
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }
export default function DateFilter() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

 

  function handleApply(onCloseModal) {
    if (from) searchParams.set("from", from);
    else searchParams.delete("from");

    if (to) searchParams.set("to", to);
    else searchParams.delete("to");

    setSearchParams(searchParams);
   onCloseModal();
  
  }

  function handleClear() {
    searchParams.delete("from");
    searchParams.delete("to");
    setSearchParams(searchParams);
    setFrom("");
    setTo("");
    
    
  }

  return (
<Modal>
 

  <Modal.Open opens="DateFilter">
   <Button >filter date</Button>
   
  </Modal.Open>



  <Modal.Window name="DateFilter">
     {({ onCloseModal }) => (
    
     <div style={{ marginBottom: "3rem" }}>
      <div style={{ marginTop: "5rem" }}>
        <label>
          From:{" "}
          <Input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </label>
         
        <label style={{ marginLeft: "1rem" }}>
          To:{" "}
          <Input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </label>
    <div style={{textAlign:"end", marginTop:"3rem"}}>
        <Button onClick={()=>handleApply(onCloseModal)} style={{ marginLeft: "1rem" }}>
          Apply
        </Button>
       </div>
      </div>
    </div>
    )}
    </Modal.Window>
    
     {(searchParams.get("from") || searchParams.get("to")) && (
        <Button onClick={handleClear} style={{ marginLeft: "0.5rem" }}>
          Clear Date Filter
        </Button>
      )} 
    </Modal>
  );
}
