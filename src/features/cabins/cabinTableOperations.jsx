import TableOperations from "../../ui/TableOperations"
import Filter from "../../ui/Filter"
import SortBy from "../../ui/SortBy"
import DateFilter from "../../ui/DateFilter"

function CabinTableOperations(){
    return(
        <div>
<TableOperations>
    <Filter filterField="discount" options={[
{value:"all" , label:"All"},
{value:"no-discount" , label:"No discount"},
{value:"with-discount" , label:"With discount"}
]}/>


<SortBy  options={[
    {value:"name-asc" , label:"sort by name (A-z)"},
    {value:"name-desc" , label:"sort by name (Z-A)"},
    {value:"regularPrice-asc" , label:"sort by name (low first)"},
    {value:"regularPrice-desc" , label:"sort by name (high first)"},
    {value:"maxCapacity-asc" , label:"sort by capacity (low first)"},
    {value:"maxCapacity-desc" , label:"sort by capacity (high first)"}

]}/>
<DateFilter />

</TableOperations>
        </div>
    )
}
export default CabinTableOperations;