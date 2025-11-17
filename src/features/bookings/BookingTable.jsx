import BookingRow from "./BookingRow";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import { useBookings } from "./useBookings";
import Empty from "../../ui/Empty";
import Pagination from "../../ui/Pagination";

import { useSearchParams } from "react-router-dom";

function BookingTable() {
   const {isLoading , error, bookings , count } = useBookings();
  const [searchParams] = useSearchParams()

if (isLoading) return <p>Loading bookings...</p>;
 if(!bookings.length) return <Empty resourceName='booking' />
if (error) return <p>Something went wrong: {error.message}</p>;

// Optional: handle date range filters from DateFilter
let filteredBookings = bookings;
const from = searchParams.get("from");
const to = searchParams.get("to");
if (from || to) {
   filteredBookings = bookings.filter((cabin) => {
    const created = new Date(cabin.created_at);
    const fromDate = from ? new Date(from) : null;
    const toDate = to ? new Date(to) : null;

    return (!fromDate || created >= fromDate) && (!toDate || created <= toDate);
    });
}

//    //1) filter
//   const filterValue = searchParams.get('status') || "all" 

//   let filteredBookings ;
//   if (filterValue === "all") filteredBookings = bookings ;
//   if (filterValue === "checked-out") filteredBookings = bookings.filter((booking)=>booking.status === "checked-out"); 
//   if (filterValue === "checked-in") filteredBookings = bookings.filter((booking)=>booking.status === "checked-in"); 
//   if (filterValue === "unconfirmed") filteredBookings = bookings.filter((booking)=>booking.status === "unconfirmed"); 

//   if (error) return 'An error has occurred: ' + error.message


// //2)sort 
//   const sortBy = searchParams.get("sortBy") || "startDate-asc"
//   const [field, direction] = sortBy.split("-");
//   const modifier = direction === "asc" ? 1 : -1;
//   const sortedBookings = filteredBookings.sort((a,b)=> (a[field] - b[field])* modifier) ;

 


  return (
    <Menus>
      <Table columns="0.6fr 2fr 2.4fr 1.4fr 1fr 3.2rem">
        <Table.Header>
          <div>Cabin</div>
          <div>Guest</div>
          <div>Dates</div>
          <div>Status</div>
          <div>Amount</div>
          <div></div>
        </Table.Header>

        <Table.Body
         //data={bookings}
         //data={filteredBookings}
         //data={sortedBookings}
         data={filteredBookings}PAGE_SIZE
          render={(booking) => (
            <BookingRow key={booking.id} booking={booking} />
          )}
        />
        <Table.Footer>
          <Pagination count={count} />
        </Table.Footer>
      </Table>
    </Menus>
  );
}

export default BookingTable;
