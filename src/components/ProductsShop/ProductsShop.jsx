import ActiveFilter from "../ActiveFilter/ActiveFilter";
import Filter from "../Filter/Filter";
import Productsnonetitle from "../Productsnonetitle/Productsnonetitle";
import Pagination from "../Pagination/Pagination";
import { useState } from "react";

const ProductsShop = () => {
  const [page, setPage] = useState(1);
  



  return (
    <div >

    
<div className='w-full max-w-[1285px] mx-auto mt-[40px]'> 

       <div className="flex justify-between">
       <div className="flex gap-4">
       <Filter
        placeholder="Select Category"
        // options={}
        // onSelect={}
         />
       <Filter
        placeholder="Select Price"
        // options={}
        // onSelect={}
       />
       <Filter
        placeholder="Select Rating"
        // options={}
        // onSelect={}
       />
       </div>
       <div className="flex gap-4">
       <Filter
        placeholder="Sort by: Latest"
        // options={}
        // onSelect={}
         />
       <Filter
        placeholder="Show: 16"
        // options={}
        // onSelect={}
       />
       
       </div>
       </div>
</div>
<div>
  <ActiveFilter/>
</div>
<Productsnonetitle/>

<Pagination totalPages={21} currentPage={page} onPageChange={setPage} />






    </div>
  );
};

export default ProductsShop;