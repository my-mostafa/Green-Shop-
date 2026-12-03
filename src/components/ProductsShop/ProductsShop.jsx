// ProductsShop.js
import ActiveFilter from "../ActiveFilter/ActiveFilter";
import Filter from "../Filter/Filter";
import Productsnonetitle from "../Productsnonetitle/Productsnonetitle";
import Pagination from "../Pagination/Pagination";
import { useState, useContext, useEffect } from "react";
import { FilterContext, FilterProvider } from "../Context/FilterContext";
import { useParams } from "react-router-dom";

const ProductsShopContent = () => {
  const [page, setPage] = useState(1);
  const { addFilter } = useContext(FilterContext);
  const { category } = useParams();

  useEffect(() => {
    if (category) addFilter("category", category);
  }, [category]);

  return (
    <div>
      <div className='w-full max-w-[1285px] mx-auto mt-[40px]'> 
      <div className="flex flex-col gap-3 lg:flex-row lg:justify-between lg:gap-4">

{/* گروه اول: فیلترها */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 lg:flex lg:gap-4">
  <Filter filterId="category" placeholder="Select Category" options={[
    "Fresh Fruit","Fresh Vegetables","Meat & Fish",
    "Snacks","Beverages","Beauty & Health",
    "Bread & Bakery","Baking Needs","Cooking",
    "Diabetic Food","Dish Detergents","Oil",
  ]}/>

  <Filter filterId="price" placeholder="Select Price" options={[
    "0 $ – 10 $","10 $ – 20 $","20 $ – 50 $",
    "50 $ – 100 $","100 $ – 200 $","+ 200 $",
  ]}/>

  <Filter filterId="rating" placeholder="Select Rating" options={[
    "★★★★★ (5 stars)","★★★★☆ (4 stars)","★★★☆☆ (3 stars)",
    "★★☆☆☆ (2 stars)","★☆☆☆☆ (1 stars)"
  ]}/>
</div>

{/* گروه دوم: مرتب‌سازی و تعداد نمایش */}
<div className="grid grid-cols-2 gap-3 lg:flex lg:gap-4">
  <Filter filterId="sort" placeholder="Sort by: Latest" options={[
    "Sort by: Latest","Sort by: Oldest","Price: Low to High",
    "Price: High to Low","Rating: High to Low",
    "Popularity","Best Selling"
  ]}/>

  <Filter filterId="show" placeholder="Show: 16" options={[
    "Show: 12","Show: 16","Show: 24","Show: 36","Show: 48","Show: 60"
  ]}/>
</div>

</div>
      </div>

      <ActiveFilter/>
      <Productsnonetitle/>
      <Pagination totalPages={21} currentPage={page} onPageChange={setPage} />
    </div>
  );
};

const ProductsShop = () => {
  return (
    <FilterProvider>
      <ProductsShopContent />
    </FilterProvider>
  );
};

export default ProductsShop;
