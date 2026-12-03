import Filter from "../Filter/Filter";
import Pagination from "../Pagination/Pagination";
import "./BlogMain.css"
import { useState } from "react";

const BlogMain = () => {
const [page, setPage] = useState(1);
const [active, setActive] = useState("Low fat");
const tags = [
  "Healthy",
  "Low fat",
  "Vegetarian",
  "Bread",
  "Kid foods",
  "Vitamins",
  "Snacks",
  "Tiffin",
  "Meat",
  "Launch",
  "Dinner",
];
const categories = [
  { name: "Fresh Fruit", count: 134 },
  { name: "Vegetables", count: 150 },
  { name: "Cooking", count: 54 },
  { name: "Snacks", count: 47 },
  { name: "Beverages", count: 43 },
  { name: "Beauty & Health", count: 38 },
  { name: "Bread & Bakery", count: 15 },
];
const images = [
  "../../../public/images/gallery1.png",
  "../../../public/images/gallery2.png",
  "../../../public/images/gallery3.png",
  "../../../public/images/gallery4.png",
  "../../../public/images/gallery5.png",
  "../../../public/images/gallery6.png",
  "../../../public/images/gallery7.png",
  "../../../public/images/gallery.png",
  ];
  const items = [
    {
    img: "../../../public/images/gallery1.png",
    title: "Curabitur porttitor orci eget neque accumsan.",
    date: "Apr 25, 2021",
    },
    {
    img: "../../../public/images/gallery1.png",
    title: "Donec mattis arcu faucibus suscipit viverra.",
    date: "Apr 25, 2021",
    },
    {
    img: "../../../public/images/gallery1.png",
    title: "Quisque posuere tempus rutrum. Integer velit ex.",
    date: "Apr 25, 2021",
    },
    ];
  
  return (<>
  
<div className="grid grid-cols-3 w-[1320px] mx-auto">

<div className="col-span-1">
  <div className="flex justify-start">
    <div className="bg-[#00B207] w-[131px] h-[45px] flex justify-center items-center font-semibold text-[14px] gap-3 rounded-full mt-8 mb-8">
            <span className="text-white">Filter</span>
            <svg width="22" height="19" viewBox="0 0 22 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M18 5H9" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M13 14H4" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="5" cy="5" r="4" stroke="white" stroke-width="1.5"/>
<circle cx="17" cy="14" r="4" stroke="white" stroke-width="1.5"/>
</svg>

    </div>
  </div>
  <div>
  <div className="flex items-center w-[424px] h-[49px] max-w-md rounded overflow-hidden border border-gray-300">
      <div className="pl-3 text-gray-500">
      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.16667 16.3333C12.8486 16.3333 15.8333 13.3486 15.8333 9.66667C15.8333 5.98477 12.8486 3 9.16667 3C5.48477 3 2.5 5.98477 2.5 9.66667C2.5 13.3486 5.48477 16.3333 9.16667 16.3333Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M17.4999 18L13.8749 14.375" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
      <input
        type="text"
        placeholder="Search"
        className="flex-grow px-3 py-2 outline-none text-gray-500"
      />
     
    </div>
<hr  className="w-[424px] mt-8 text-gray-200"/>
<div className="w-[424px] h-[341px] pt-6 ">
      {/* Title */}
      <h2 className="text-[20px] font-medium text-gray-900 mb-6">
        Top Categories
      </h2>

      {/* List */}
      <ul className="">
        {categories.map((item, index) => (
          <li
            key={index}
            className="flex justify-between mb-4 text-gray-900"
          >
            <span className="text-[14px] font-medium">{item.name}</span>
            <span className="text-[14px] font-normal text-gray-500">({item.count})</span>
          </li>
        ))}
      </ul>
    </div>
    <hr  className="w-[424px] mt-4 text-gray-200"/>
    <h2 className="text-[20px] mt-8  font-medium text-gray-900 mb-6">
    Popular Tag
      </h2>
    <div className="flex  flex-wrap gap-3">
      {tags.map((tag, index) => {
        const isActive = active === tag;
        return (
          <button
            key={index}
            onClick={() => setActive(tag)}
            className={`px-4 py-1 rounded-full text-[14px] font-normal 
              ${isActive ? "bg-[#00B207] text-white" : "bg-gray-100 text-gray-800"}`}
          >
            {tag}
          </button>
        );
      })}
    </div>
    <hr  className="w-[424px] mt-8 text-gray-200"/>
    <h2 className="text-[20px] mt-6 font-medium text-gray-900 mb-6">
    Our Gallery
      </h2>
      <div className="grid grid-cols-4 gap-2">
{images.map((src, i) => (
<img
key={i}
src={src}
alt={`gallery-${i}`}
className="w-[100px] h-[100px] object-cover rounded-[6px]"
/>
))}
</div>
<hr  className="w-[424px] mt-8 text-gray-200"/>
<h2 className="text-[20px] mt-6  font-medium text-gray-900 mb-4">
Recently Added
      </h2>



<div className="w-[424px] flex flex-col gap-5">
{items.map((item, i) => (
<div key={i} className="flex gap-3">
<img
src={item.img}
alt={`news-${i}`}
className="w-[100px] h-[70px] object-cover rounded-[6px]"
/>
<div className="flex flex-col justify-between gap-1">
<p className="text-[16px] font-medium text-gray-900 leading-snug">
{item.title}
</p>
<div className="flex items-center">
<svg
width="18"
height="19"
viewBox="0 0 18 19"
fill="none"
xmlns="http://www.w3.org/2000/svg"
>
<path
d="M14.25 3.5H3.75C2.92157 3.5 2.25 4.17157 2.25 5V15.5C2.25 16.3284 2.92157 17 3.75 17H14.25C15.0784 17 15.75 16.3284 15.75 15.5V5C15.75 4.17157 15.0784 3.5 14.25 3.5Z"
stroke="#00B307"
strokeLinecap="round"
strokeLinejoin="round"
/>
<path
d="M12 2V5"
stroke="#00B307"
strokeLinecap="round"
strokeLinejoin="round"
/>
<path
d="M6 2V5"
stroke="#00B307"
strokeLinecap="round"
strokeLinejoin="round"
/>
<path
d="M2.25 8H15.75"
stroke="#00B307"
strokeLinecap="round"
strokeLinejoin="round"
/>
</svg>
<span className="text-[14px] font-normal ms-1 text-gray-500">
{item.date}
</span>
</div>
</div>
</div>
))}
</div>







  </div>
</div>
<div className="col-span-2">
<div className="flex justify-between mt-8">
<div className="flex items-center justify-center gap-1 "> <span className="font-normal text-sm text-gray-500">Sort by:</span> 











{/* //فیلتر رو کامنت کن مشکل حل میشه  */}










{/* <Filter
        
        font = "font-normal ms-1"
        placeholder="Latest"
        // options={}
        // onSelect={}
         /> */}
         
         </div>
         <div className='text-[14px] font-medium whitespace-nowrap'>
        54 <span className='font-normal text-gray-500'>Results found.</span>
      </div>
</div>
<div className="grid grid-cols-2 mt-8 gap-6 mb-13">
        <div className="Newsbox w-[424px] h-[494px]">
         <div className="relative "> 
          <img src="../../../public/images/LatestNewsImage.png" alt="LatestNewsImage" />
          <div className="Newsboxdate flex flex-col items-center justify-center bg-[#FFFFFFD9] rounded-[4px]   bottom-6 left-6 h-[58px] w-[58px] absolute">
            <span className="font-poppins font-medium text-[20px] text-gray-900">18</span>
      <span className="font-poppins font-medium text-[12px] text-gray-500">Nov</span>
          </div>
         </div>
         <div className=" p-[24px] bg-white rounded-b-md  shadow-sm font-poppins">

  <div className="flex items-center gap-4 text-gray-700 text-[14px] mb-[8px] font-normal">
    <div className="flex items-center gap-1">

      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.1582 11.675L11.1832 17.65C11.0284 17.805 10.8446 17.9279 10.6422 18.0118C10.4399 18.0956 10.223 18.1388 10.004 18.1388C9.78498 18.1388 9.5681 18.0956 9.36577 18.0118C9.16344 17.9279 8.97963 17.805 8.82484 17.65L1.6665 10.5V2.16666H9.99984L17.1582 9.32499C17.4686 9.63726 17.6428 10.0597 17.6428 10.5C17.6428 10.9403 17.4686 11.3627 17.1582 11.675V11.675Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M5.83301 6.33331H5.84134" stroke="#B3B3B3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>Food</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.0003 9.66667C11.8413 9.66667 13.3337 8.17428 13.3337 6.33333C13.3337 4.49238 11.8413 3 10.0003 3C8.15938 3 6.66699 4.49238 6.66699 6.33333C6.66699 8.17428 8.15938 9.66667 10.0003 9.66667Z" stroke="#B3B3B3" stroke-width="1.2"/>
<path d="M12.5002 12.1667H7.50019C5.19852 12.1667 3.13769 14.2917 4.65186 16.0242C5.68186 17.2025 7.38519 18 10.0002 18C12.6152 18 14.3177 17.2025 15.3477 16.0242C16.8627 14.2909 14.801 12.1667 12.5002 12.1667Z" stroke="#B3B3B3" stroke-width="1.2"/>
</svg>

      <span>By Admin</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5238 14.2728L9.48206 16.0087C9.43209 16.092 9.36139 16.1609 9.27687 16.2088C9.19234 16.2566 9.09686 16.2818 8.99972 16.2818C8.90258 16.2818 8.8071 16.2566 8.72257 16.2088C8.63804 16.1609 8.56735 16.092 8.51738 16.0087L7.47675 14.2728C7.42671 14.1895 7.35596 14.1206 7.27138 14.0728C7.1868 14.025 7.09128 13.9999 6.99413 14H2.8125C2.66332 14 2.52024 13.9407 2.41475 13.8352C2.30926 13.7298 2.25 13.5867 2.25 13.4375V4.4375C2.25 4.28832 2.30926 4.14524 2.41475 4.03975C2.52024 3.93426 2.66332 3.875 2.8125 3.875H15.1875C15.3367 3.875 15.4798 3.93426 15.5852 4.03975C15.6907 4.14524 15.75 4.28832 15.75 4.4375V13.4375C15.75 13.5867 15.6907 13.7298 15.5852 13.8352C15.4798 13.9407 15.3367 14 15.1875 14H11.0059C10.9088 14 10.8134 14.0252 10.7289 14.073C10.6445 14.1208 10.5738 14.1896 10.5238 14.2728V14.2728Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>65 Comments</span>
    </div>
  </div>

  <p className="Newsboxtext w-[376px] text-gray-900 font-medium text-[18px] leading-snug">
  Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.
  </p>

  <div className="flex items-center mt-[20px] gap-1 text-[#00B207] font-semibold text-[16px] ">
    <span>Read More</span>
    <svg className="mt-1 ms-1" width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 7.50049H1" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.9502 1.47549L16.0002 7.49949L9.9502 13.5245" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  </div>
</div>


        </div>
        <div className="Newsbox w-[424px] h-[494]">
         <div className="relative "> 
          <img src="../../../public/images/BlogMain.png" alt="LatestNewsImage" />
          <div className="Newsboxdate flex flex-col items-center justify-center bg-[#FFFFFFD9] rounded-[4px]   bottom-6 left-6 h-[58px] w-[58px] absolute">
            <span className="font-poppins font-medium text-[20px] text-gray-900">18</span>
      <span className="font-poppins font-medium text-[12px] text-gray-500">Nov</span>
          </div>
         </div>
         <div className=" p-[24px] bg-white rounded-b-md  shadow-sm font-poppins">

  <div className="flex items-center gap-4 text-gray-700 text-[14px] mb-[8px] font-normal">
    <div className="flex items-center gap-1">

      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.1582 11.675L11.1832 17.65C11.0284 17.805 10.8446 17.9279 10.6422 18.0118C10.4399 18.0956 10.223 18.1388 10.004 18.1388C9.78498 18.1388 9.5681 18.0956 9.36577 18.0118C9.16344 17.9279 8.97963 17.805 8.82484 17.65L1.6665 10.5V2.16666H9.99984L17.1582 9.32499C17.4686 9.63726 17.6428 10.0597 17.6428 10.5C17.6428 10.9403 17.4686 11.3627 17.1582 11.675V11.675Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M5.83301 6.33331H5.84134" stroke="#B3B3B3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>Food</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.0003 9.66667C11.8413 9.66667 13.3337 8.17428 13.3337 6.33333C13.3337 4.49238 11.8413 3 10.0003 3C8.15938 3 6.66699 4.49238 6.66699 6.33333C6.66699 8.17428 8.15938 9.66667 10.0003 9.66667Z" stroke="#B3B3B3" stroke-width="1.2"/>
<path d="M12.5002 12.1667H7.50019C5.19852 12.1667 3.13769 14.2917 4.65186 16.0242C5.68186 17.2025 7.38519 18 10.0002 18C12.6152 18 14.3177 17.2025 15.3477 16.0242C16.8627 14.2909 14.801 12.1667 12.5002 12.1667Z" stroke="#B3B3B3" stroke-width="1.2"/>
</svg>

      <span>By Admin</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5238 14.2728L9.48206 16.0087C9.43209 16.092 9.36139 16.1609 9.27687 16.2088C9.19234 16.2566 9.09686 16.2818 8.99972 16.2818C8.90258 16.2818 8.8071 16.2566 8.72257 16.2088C8.63804 16.1609 8.56735 16.092 8.51738 16.0087L7.47675 14.2728C7.42671 14.1895 7.35596 14.1206 7.27138 14.0728C7.1868 14.025 7.09128 13.9999 6.99413 14H2.8125C2.66332 14 2.52024 13.9407 2.41475 13.8352C2.30926 13.7298 2.25 13.5867 2.25 13.4375V4.4375C2.25 4.28832 2.30926 4.14524 2.41475 4.03975C2.52024 3.93426 2.66332 3.875 2.8125 3.875H15.1875C15.3367 3.875 15.4798 3.93426 15.5852 4.03975C15.6907 4.14524 15.75 4.28832 15.75 4.4375V13.4375C15.75 13.5867 15.6907 13.7298 15.5852 13.8352C15.4798 13.9407 15.3367 14 15.1875 14H11.0059C10.9088 14 10.8134 14.0252 10.7289 14.073C10.6445 14.1208 10.5738 14.1896 10.5238 14.2728V14.2728Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>65 Comments</span>
    </div>
  </div>

  <p className="Newsboxtext w-[376px] text-gray-900 font-medium text-[18px] leading-snug">
  Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.
  </p>

  <div className="flex items-center mt-[20px] gap-1 text-[#00B207] font-semibold text-[16px] ">
    <span>Read More</span>
    <svg className="mt-1 ms-1" width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 7.50049H1" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.9502 1.47549L16.0002 7.49949L9.9502 13.5245" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  </div>
</div>


        </div>
        <div className="Newsbox w-[424px] h-[494]">
         <div className="relative "> 
          <img src="../../../public/images/BlogMain1.png" alt="LatestNewsImage" />
          <div className="Newsboxdate flex flex-col items-center justify-center bg-[#FFFFFFD9] rounded-[4px]   bottom-6 left-6 h-[58px] w-[58px] absolute">
            <span className="font-poppins font-medium text-[20px] text-gray-900">18</span>
      <span className="font-poppins font-medium text-[12px] text-gray-500">Nov</span>
          </div>
         </div>
         <div className=" p-[24px] bg-white rounded-b-md  shadow-sm font-poppins">

  <div className="flex items-center gap-4 text-gray-700 text-[14px] mb-[8px] font-normal">
    <div className="flex items-center gap-1">

      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.1582 11.675L11.1832 17.65C11.0284 17.805 10.8446 17.9279 10.6422 18.0118C10.4399 18.0956 10.223 18.1388 10.004 18.1388C9.78498 18.1388 9.5681 18.0956 9.36577 18.0118C9.16344 17.9279 8.97963 17.805 8.82484 17.65L1.6665 10.5V2.16666H9.99984L17.1582 9.32499C17.4686 9.63726 17.6428 10.0597 17.6428 10.5C17.6428 10.9403 17.4686 11.3627 17.1582 11.675V11.675Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M5.83301 6.33331H5.84134" stroke="#B3B3B3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>Food</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.0003 9.66667C11.8413 9.66667 13.3337 8.17428 13.3337 6.33333C13.3337 4.49238 11.8413 3 10.0003 3C8.15938 3 6.66699 4.49238 6.66699 6.33333C6.66699 8.17428 8.15938 9.66667 10.0003 9.66667Z" stroke="#B3B3B3" stroke-width="1.2"/>
<path d="M12.5002 12.1667H7.50019C5.19852 12.1667 3.13769 14.2917 4.65186 16.0242C5.68186 17.2025 7.38519 18 10.0002 18C12.6152 18 14.3177 17.2025 15.3477 16.0242C16.8627 14.2909 14.801 12.1667 12.5002 12.1667Z" stroke="#B3B3B3" stroke-width="1.2"/>
</svg>

      <span>By Admin</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5238 14.2728L9.48206 16.0087C9.43209 16.092 9.36139 16.1609 9.27687 16.2088C9.19234 16.2566 9.09686 16.2818 8.99972 16.2818C8.90258 16.2818 8.8071 16.2566 8.72257 16.2088C8.63804 16.1609 8.56735 16.092 8.51738 16.0087L7.47675 14.2728C7.42671 14.1895 7.35596 14.1206 7.27138 14.0728C7.1868 14.025 7.09128 13.9999 6.99413 14H2.8125C2.66332 14 2.52024 13.9407 2.41475 13.8352C2.30926 13.7298 2.25 13.5867 2.25 13.4375V4.4375C2.25 4.28832 2.30926 4.14524 2.41475 4.03975C2.52024 3.93426 2.66332 3.875 2.8125 3.875H15.1875C15.3367 3.875 15.4798 3.93426 15.5852 4.03975C15.6907 4.14524 15.75 4.28832 15.75 4.4375V13.4375C15.75 13.5867 15.6907 13.7298 15.5852 13.8352C15.4798 13.9407 15.3367 14 15.1875 14H11.0059C10.9088 14 10.8134 14.0252 10.7289 14.073C10.6445 14.1208 10.5738 14.1896 10.5238 14.2728V14.2728Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>65 Comments</span>
    </div>
  </div>

  <p className="Newsboxtext w-[376px] text-gray-900 font-medium text-[18px] leading-snug">
  Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.
  </p>

  <div className="flex items-center mt-[20px] gap-1 text-[#00B207] font-semibold text-[16px] ">
    <span>Read More</span>
    <svg className="mt-1 ms-1" width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 7.50049H1" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.9502 1.47549L16.0002 7.49949L9.9502 13.5245" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  </div>
</div>


        </div>
        <div className="Newsbox w-[424px] h-[494]">
         <div className="relative "> 
          <img src="../../../public/images/BlogMain2.png" alt="LatestNewsImage" />
          <div className="Newsboxdate flex flex-col items-center justify-center bg-[#FFFFFFD9] rounded-[4px]   bottom-6 left-6 h-[58px] w-[58px] absolute">
            <span className="font-poppins font-medium text-[20px] text-gray-900">18</span>
      <span className="font-poppins font-medium text-[12px] text-gray-500">Nov</span>
          </div>
         </div>
         <div className=" p-[24px] bg-white rounded-b-md  shadow-sm font-poppins">

  <div className="flex items-center gap-4 text-gray-700 text-[14px] mb-[8px] font-normal">
    <div className="flex items-center gap-1">

      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.1582 11.675L11.1832 17.65C11.0284 17.805 10.8446 17.9279 10.6422 18.0118C10.4399 18.0956 10.223 18.1388 10.004 18.1388C9.78498 18.1388 9.5681 18.0956 9.36577 18.0118C9.16344 17.9279 8.97963 17.805 8.82484 17.65L1.6665 10.5V2.16666H9.99984L17.1582 9.32499C17.4686 9.63726 17.6428 10.0597 17.6428 10.5C17.6428 10.9403 17.4686 11.3627 17.1582 11.675V11.675Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M5.83301 6.33331H5.84134" stroke="#B3B3B3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>Food</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.0003 9.66667C11.8413 9.66667 13.3337 8.17428 13.3337 6.33333C13.3337 4.49238 11.8413 3 10.0003 3C8.15938 3 6.66699 4.49238 6.66699 6.33333C6.66699 8.17428 8.15938 9.66667 10.0003 9.66667Z" stroke="#B3B3B3" stroke-width="1.2"/>
<path d="M12.5002 12.1667H7.50019C5.19852 12.1667 3.13769 14.2917 4.65186 16.0242C5.68186 17.2025 7.38519 18 10.0002 18C12.6152 18 14.3177 17.2025 15.3477 16.0242C16.8627 14.2909 14.801 12.1667 12.5002 12.1667Z" stroke="#B3B3B3" stroke-width="1.2"/>
</svg>

      <span>By Admin</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5238 14.2728L9.48206 16.0087C9.43209 16.092 9.36139 16.1609 9.27687 16.2088C9.19234 16.2566 9.09686 16.2818 8.99972 16.2818C8.90258 16.2818 8.8071 16.2566 8.72257 16.2088C8.63804 16.1609 8.56735 16.092 8.51738 16.0087L7.47675 14.2728C7.42671 14.1895 7.35596 14.1206 7.27138 14.0728C7.1868 14.025 7.09128 13.9999 6.99413 14H2.8125C2.66332 14 2.52024 13.9407 2.41475 13.8352C2.30926 13.7298 2.25 13.5867 2.25 13.4375V4.4375C2.25 4.28832 2.30926 4.14524 2.41475 4.03975C2.52024 3.93426 2.66332 3.875 2.8125 3.875H15.1875C15.3367 3.875 15.4798 3.93426 15.5852 4.03975C15.6907 4.14524 15.75 4.28832 15.75 4.4375V13.4375C15.75 13.5867 15.6907 13.7298 15.5852 13.8352C15.4798 13.9407 15.3367 14 15.1875 14H11.0059C10.9088 14 10.8134 14.0252 10.7289 14.073C10.6445 14.1208 10.5738 14.1896 10.5238 14.2728V14.2728Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>65 Comments</span>
    </div>
  </div>

  <p className="Newsboxtext w-[376px] text-gray-900 font-medium text-[18px] leading-snug">
  Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.
  </p>

  <div className="flex items-center mt-[20px] gap-1 text-[#00B207] font-semibold text-[16px] ">
    <span>Read More</span>
    <svg className="mt-1 ms-1" width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 7.50049H1" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.9502 1.47549L16.0002 7.49949L9.9502 13.5245" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  </div>
</div>


        </div>
        <div className="Newsbox w-[424px] h-[494]">
         <div className="relative "> 
          <img src="../../../public/images/BlogMain3.png" alt="LatestNewsImage" />
          <div className="Newsboxdate flex flex-col items-center justify-center bg-[#FFFFFFD9] rounded-[4px]   bottom-6 left-6 h-[58px] w-[58px] absolute">
            <span className="font-poppins font-medium text-[20px] text-gray-900">18</span>
      <span className="font-poppins font-medium text-[12px] text-gray-500">Nov</span>
          </div>
         </div>
         <div className=" p-[24px] bg-white rounded-b-md  shadow-sm font-poppins">

  <div className="flex items-center gap-4 text-gray-700 text-[14px] mb-[8px] font-normal">
    <div className="flex items-center gap-1">

      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.1582 11.675L11.1832 17.65C11.0284 17.805 10.8446 17.9279 10.6422 18.0118C10.4399 18.0956 10.223 18.1388 10.004 18.1388C9.78498 18.1388 9.5681 18.0956 9.36577 18.0118C9.16344 17.9279 8.97963 17.805 8.82484 17.65L1.6665 10.5V2.16666H9.99984L17.1582 9.32499C17.4686 9.63726 17.6428 10.0597 17.6428 10.5C17.6428 10.9403 17.4686 11.3627 17.1582 11.675V11.675Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M5.83301 6.33331H5.84134" stroke="#B3B3B3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>Food</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.0003 9.66667C11.8413 9.66667 13.3337 8.17428 13.3337 6.33333C13.3337 4.49238 11.8413 3 10.0003 3C8.15938 3 6.66699 4.49238 6.66699 6.33333C6.66699 8.17428 8.15938 9.66667 10.0003 9.66667Z" stroke="#B3B3B3" stroke-width="1.2"/>
<path d="M12.5002 12.1667H7.50019C5.19852 12.1667 3.13769 14.2917 4.65186 16.0242C5.68186 17.2025 7.38519 18 10.0002 18C12.6152 18 14.3177 17.2025 15.3477 16.0242C16.8627 14.2909 14.801 12.1667 12.5002 12.1667Z" stroke="#B3B3B3" stroke-width="1.2"/>
</svg>

      <span>By Admin</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5238 14.2728L9.48206 16.0087C9.43209 16.092 9.36139 16.1609 9.27687 16.2088C9.19234 16.2566 9.09686 16.2818 8.99972 16.2818C8.90258 16.2818 8.8071 16.2566 8.72257 16.2088C8.63804 16.1609 8.56735 16.092 8.51738 16.0087L7.47675 14.2728C7.42671 14.1895 7.35596 14.1206 7.27138 14.0728C7.1868 14.025 7.09128 13.9999 6.99413 14H2.8125C2.66332 14 2.52024 13.9407 2.41475 13.8352C2.30926 13.7298 2.25 13.5867 2.25 13.4375V4.4375C2.25 4.28832 2.30926 4.14524 2.41475 4.03975C2.52024 3.93426 2.66332 3.875 2.8125 3.875H15.1875C15.3367 3.875 15.4798 3.93426 15.5852 4.03975C15.6907 4.14524 15.75 4.28832 15.75 4.4375V13.4375C15.75 13.5867 15.6907 13.7298 15.5852 13.8352C15.4798 13.9407 15.3367 14 15.1875 14H11.0059C10.9088 14 10.8134 14.0252 10.7289 14.073C10.6445 14.1208 10.5738 14.1896 10.5238 14.2728V14.2728Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>65 Comments</span>
    </div>
  </div>

  <p className="Newsboxtext w-[376px] text-gray-900 font-medium text-[18px] leading-snug">
  Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.
  </p>

  <div className="flex items-center mt-[20px] gap-1 text-[#00B207] font-semibold text-[16px] ">
    <span>Read More</span>
    <svg className="mt-1 ms-1" width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 7.50049H1" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.9502 1.47549L16.0002 7.49949L9.9502 13.5245" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  </div>
</div>


        </div>
        <div className="Newsbox w-[424px] h-[494]">
         <div className="relative "> 
          <img src="../../../public/images/BlogMain3.png" alt="LatestNewsImage" />
          <div className="Newsboxdate flex flex-col items-center justify-center bg-[#FFFFFFD9] rounded-[4px]   bottom-6 left-6 h-[58px] w-[58px] absolute">
            <span className="font-poppins font-medium text-[20px] text-gray-900">18</span>
      <span className="font-poppins font-medium text-[12px] text-gray-500">Nov</span>
          </div>
         </div>
         <div className=" p-[24px] bg-white rounded-b-md  shadow-sm font-poppins">

  <div className="flex items-center gap-4 text-gray-700 text-[14px] mb-[8px] font-normal">
    <div className="flex items-center gap-1">

      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.1582 11.675L11.1832 17.65C11.0284 17.805 10.8446 17.9279 10.6422 18.0118C10.4399 18.0956 10.223 18.1388 10.004 18.1388C9.78498 18.1388 9.5681 18.0956 9.36577 18.0118C9.16344 17.9279 8.97963 17.805 8.82484 17.65L1.6665 10.5V2.16666H9.99984L17.1582 9.32499C17.4686 9.63726 17.6428 10.0597 17.6428 10.5C17.6428 10.9403 17.4686 11.3627 17.1582 11.675V11.675Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M5.83301 6.33331H5.84134" stroke="#B3B3B3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>Food</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.0003 9.66667C11.8413 9.66667 13.3337 8.17428 13.3337 6.33333C13.3337 4.49238 11.8413 3 10.0003 3C8.15938 3 6.66699 4.49238 6.66699 6.33333C6.66699 8.17428 8.15938 9.66667 10.0003 9.66667Z" stroke="#B3B3B3" stroke-width="1.2"/>
<path d="M12.5002 12.1667H7.50019C5.19852 12.1667 3.13769 14.2917 4.65186 16.0242C5.68186 17.2025 7.38519 18 10.0002 18C12.6152 18 14.3177 17.2025 15.3477 16.0242C16.8627 14.2909 14.801 12.1667 12.5002 12.1667Z" stroke="#B3B3B3" stroke-width="1.2"/>
</svg>

      <span>By Admin</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5238 14.2728L9.48206 16.0087C9.43209 16.092 9.36139 16.1609 9.27687 16.2088C9.19234 16.2566 9.09686 16.2818 8.99972 16.2818C8.90258 16.2818 8.8071 16.2566 8.72257 16.2088C8.63804 16.1609 8.56735 16.092 8.51738 16.0087L7.47675 14.2728C7.42671 14.1895 7.35596 14.1206 7.27138 14.0728C7.1868 14.025 7.09128 13.9999 6.99413 14H2.8125C2.66332 14 2.52024 13.9407 2.41475 13.8352C2.30926 13.7298 2.25 13.5867 2.25 13.4375V4.4375C2.25 4.28832 2.30926 4.14524 2.41475 4.03975C2.52024 3.93426 2.66332 3.875 2.8125 3.875H15.1875C15.3367 3.875 15.4798 3.93426 15.5852 4.03975C15.6907 4.14524 15.75 4.28832 15.75 4.4375V13.4375C15.75 13.5867 15.6907 13.7298 15.5852 13.8352C15.4798 13.9407 15.3367 14 15.1875 14H11.0059C10.9088 14 10.8134 14.0252 10.7289 14.073C10.6445 14.1208 10.5738 14.1896 10.5238 14.2728V14.2728Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>65 Comments</span>
    </div>
  </div>

  <p className="Newsboxtext w-[376px] text-gray-900 font-medium text-[18px] leading-snug">
  Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.
  </p>

  <div className="flex items-center mt-[20px] gap-1 text-[#00B207] font-semibold text-[16px] ">
    <span>Read More</span>
    <svg className="mt-1 ms-1" width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 7.50049H1" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.9502 1.47549L16.0002 7.49949L9.9502 13.5245" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  </div>
</div>


        </div>
        <div className="Newsbox w-[424px] h-[494]">
         <div className="relative "> 
          <img src="../../../public/images/BlogMain3.png" alt="LatestNewsImage" />
          <div className="Newsboxdate flex flex-col items-center justify-center bg-[#FFFFFFD9] rounded-[4px]   bottom-6 left-6 h-[58px] w-[58px] absolute">
            <span className="font-poppins font-medium text-[20px] text-gray-900">18</span>
      <span className="font-poppins font-medium text-[12px] text-gray-500">Nov</span>
          </div>
         </div>
         <div className=" p-[24px] bg-white rounded-b-md  shadow-sm font-poppins">

  <div className="flex items-center gap-4 text-gray-700 text-[14px] mb-[8px] font-normal">
    <div className="flex items-center gap-1">

      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.1582 11.675L11.1832 17.65C11.0284 17.805 10.8446 17.9279 10.6422 18.0118C10.4399 18.0956 10.223 18.1388 10.004 18.1388C9.78498 18.1388 9.5681 18.0956 9.36577 18.0118C9.16344 17.9279 8.97963 17.805 8.82484 17.65L1.6665 10.5V2.16666H9.99984L17.1582 9.32499C17.4686 9.63726 17.6428 10.0597 17.6428 10.5C17.6428 10.9403 17.4686 11.3627 17.1582 11.675V11.675Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M5.83301 6.33331H5.84134" stroke="#B3B3B3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>Food</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.0003 9.66667C11.8413 9.66667 13.3337 8.17428 13.3337 6.33333C13.3337 4.49238 11.8413 3 10.0003 3C8.15938 3 6.66699 4.49238 6.66699 6.33333C6.66699 8.17428 8.15938 9.66667 10.0003 9.66667Z" stroke="#B3B3B3" stroke-width="1.2"/>
<path d="M12.5002 12.1667H7.50019C5.19852 12.1667 3.13769 14.2917 4.65186 16.0242C5.68186 17.2025 7.38519 18 10.0002 18C12.6152 18 14.3177 17.2025 15.3477 16.0242C16.8627 14.2909 14.801 12.1667 12.5002 12.1667Z" stroke="#B3B3B3" stroke-width="1.2"/>
</svg>

      <span>By Admin</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5238 14.2728L9.48206 16.0087C9.43209 16.092 9.36139 16.1609 9.27687 16.2088C9.19234 16.2566 9.09686 16.2818 8.99972 16.2818C8.90258 16.2818 8.8071 16.2566 8.72257 16.2088C8.63804 16.1609 8.56735 16.092 8.51738 16.0087L7.47675 14.2728C7.42671 14.1895 7.35596 14.1206 7.27138 14.0728C7.1868 14.025 7.09128 13.9999 6.99413 14H2.8125C2.66332 14 2.52024 13.9407 2.41475 13.8352C2.30926 13.7298 2.25 13.5867 2.25 13.4375V4.4375C2.25 4.28832 2.30926 4.14524 2.41475 4.03975C2.52024 3.93426 2.66332 3.875 2.8125 3.875H15.1875C15.3367 3.875 15.4798 3.93426 15.5852 4.03975C15.6907 4.14524 15.75 4.28832 15.75 4.4375V13.4375C15.75 13.5867 15.6907 13.7298 15.5852 13.8352C15.4798 13.9407 15.3367 14 15.1875 14H11.0059C10.9088 14 10.8134 14.0252 10.7289 14.073C10.6445 14.1208 10.5738 14.1896 10.5238 14.2728V14.2728Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>65 Comments</span>
    </div>
  </div>

  <p className="Newsboxtext w-[376px] text-gray-900 font-medium text-[18px] leading-snug">
  Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.
  </p>

  <div className="flex items-center mt-[20px] gap-1 text-[#00B207] font-semibold text-[16px] ">
    <span>Read More</span>
    <svg className="mt-1 ms-1" width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 7.50049H1" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.9502 1.47549L16.0002 7.49949L9.9502 13.5245" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  </div>
</div>


        </div>
        <div className="Newsbox w-[424px] h-[494]">
         <div className="relative "> 
          <img src="../../../public/images/BlogMain3.png" alt="LatestNewsImage" />
          <div className="Newsboxdate flex flex-col items-center justify-center bg-[#FFFFFFD9] rounded-[4px]   bottom-6 left-6 h-[58px] w-[58px] absolute">
            <span className="font-poppins font-medium text-[20px] text-gray-900">18</span>
      <span className="font-poppins font-medium text-[12px] text-gray-500">Nov</span>
          </div>
         </div>
         <div className=" p-[24px] bg-white rounded-b-md  shadow-sm font-poppins">

  <div className="flex items-center gap-4 text-gray-700 text-[14px] mb-[8px] font-normal">
    <div className="flex items-center gap-1">

      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.1582 11.675L11.1832 17.65C11.0284 17.805 10.8446 17.9279 10.6422 18.0118C10.4399 18.0956 10.223 18.1388 10.004 18.1388C9.78498 18.1388 9.5681 18.0956 9.36577 18.0118C9.16344 17.9279 8.97963 17.805 8.82484 17.65L1.6665 10.5V2.16666H9.99984L17.1582 9.32499C17.4686 9.63726 17.6428 10.0597 17.6428 10.5C17.6428 10.9403 17.4686 11.3627 17.1582 11.675V11.675Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M5.83301 6.33331H5.84134" stroke="#B3B3B3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>Food</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.0003 9.66667C11.8413 9.66667 13.3337 8.17428 13.3337 6.33333C13.3337 4.49238 11.8413 3 10.0003 3C8.15938 3 6.66699 4.49238 6.66699 6.33333C6.66699 8.17428 8.15938 9.66667 10.0003 9.66667Z" stroke="#B3B3B3" stroke-width="1.2"/>
<path d="M12.5002 12.1667H7.50019C5.19852 12.1667 3.13769 14.2917 4.65186 16.0242C5.68186 17.2025 7.38519 18 10.0002 18C12.6152 18 14.3177 17.2025 15.3477 16.0242C16.8627 14.2909 14.801 12.1667 12.5002 12.1667Z" stroke="#B3B3B3" stroke-width="1.2"/>
</svg>

      <span>By Admin</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5238 14.2728L9.48206 16.0087C9.43209 16.092 9.36139 16.1609 9.27687 16.2088C9.19234 16.2566 9.09686 16.2818 8.99972 16.2818C8.90258 16.2818 8.8071 16.2566 8.72257 16.2088C8.63804 16.1609 8.56735 16.092 8.51738 16.0087L7.47675 14.2728C7.42671 14.1895 7.35596 14.1206 7.27138 14.0728C7.1868 14.025 7.09128 13.9999 6.99413 14H2.8125C2.66332 14 2.52024 13.9407 2.41475 13.8352C2.30926 13.7298 2.25 13.5867 2.25 13.4375V4.4375C2.25 4.28832 2.30926 4.14524 2.41475 4.03975C2.52024 3.93426 2.66332 3.875 2.8125 3.875H15.1875C15.3367 3.875 15.4798 3.93426 15.5852 4.03975C15.6907 4.14524 15.75 4.28832 15.75 4.4375V13.4375C15.75 13.5867 15.6907 13.7298 15.5852 13.8352C15.4798 13.9407 15.3367 14 15.1875 14H11.0059C10.9088 14 10.8134 14.0252 10.7289 14.073C10.6445 14.1208 10.5738 14.1896 10.5238 14.2728V14.2728Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>65 Comments</span>
    </div>
  </div>

  <p className="Newsboxtext w-[376px] text-gray-900 font-medium text-[18px] leading-snug">
  Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.
  </p>

  <div className="flex items-center mt-[20px] gap-1 text-[#00B207] font-semibold text-[16px] ">
    <span>Read More</span>
    <svg className="mt-1 ms-1" width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 7.50049H1" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.9502 1.47549L16.0002 7.49949L9.9502 13.5245" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  </div>
</div>


        </div>
        <div className="Newsbox w-[424px] h-[494]">
         <div className="relative "> 
          <img src="../../../public/images/BlogMain3.png" alt="LatestNewsImage" />
          <div className="Newsboxdate flex flex-col items-center justify-center bg-[#FFFFFFD9] rounded-[4px]   bottom-6 left-6 h-[58px] w-[58px] absolute">
            <span className="font-poppins font-medium text-[20px] text-gray-900">18</span>
      <span className="font-poppins font-medium text-[12px] text-gray-500">Nov</span>
          </div>
         </div>
         <div className=" p-[24px] bg-white rounded-b-md  shadow-sm font-poppins">

  <div className="flex items-center gap-4 text-gray-700 text-[14px] mb-[8px] font-normal">
    <div className="flex items-center gap-1">

      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.1582 11.675L11.1832 17.65C11.0284 17.805 10.8446 17.9279 10.6422 18.0118C10.4399 18.0956 10.223 18.1388 10.004 18.1388C9.78498 18.1388 9.5681 18.0956 9.36577 18.0118C9.16344 17.9279 8.97963 17.805 8.82484 17.65L1.6665 10.5V2.16666H9.99984L17.1582 9.32499C17.4686 9.63726 17.6428 10.0597 17.6428 10.5C17.6428 10.9403 17.4686 11.3627 17.1582 11.675V11.675Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M5.83301 6.33331H5.84134" stroke="#B3B3B3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>Food</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.0003 9.66667C11.8413 9.66667 13.3337 8.17428 13.3337 6.33333C13.3337 4.49238 11.8413 3 10.0003 3C8.15938 3 6.66699 4.49238 6.66699 6.33333C6.66699 8.17428 8.15938 9.66667 10.0003 9.66667Z" stroke="#B3B3B3" stroke-width="1.2"/>
<path d="M12.5002 12.1667H7.50019C5.19852 12.1667 3.13769 14.2917 4.65186 16.0242C5.68186 17.2025 7.38519 18 10.0002 18C12.6152 18 14.3177 17.2025 15.3477 16.0242C16.8627 14.2909 14.801 12.1667 12.5002 12.1667Z" stroke="#B3B3B3" stroke-width="1.2"/>
</svg>

      <span>By Admin</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5238 14.2728L9.48206 16.0087C9.43209 16.092 9.36139 16.1609 9.27687 16.2088C9.19234 16.2566 9.09686 16.2818 8.99972 16.2818C8.90258 16.2818 8.8071 16.2566 8.72257 16.2088C8.63804 16.1609 8.56735 16.092 8.51738 16.0087L7.47675 14.2728C7.42671 14.1895 7.35596 14.1206 7.27138 14.0728C7.1868 14.025 7.09128 13.9999 6.99413 14H2.8125C2.66332 14 2.52024 13.9407 2.41475 13.8352C2.30926 13.7298 2.25 13.5867 2.25 13.4375V4.4375C2.25 4.28832 2.30926 4.14524 2.41475 4.03975C2.52024 3.93426 2.66332 3.875 2.8125 3.875H15.1875C15.3367 3.875 15.4798 3.93426 15.5852 4.03975C15.6907 4.14524 15.75 4.28832 15.75 4.4375V13.4375C15.75 13.5867 15.6907 13.7298 15.5852 13.8352C15.4798 13.9407 15.3367 14 15.1875 14H11.0059C10.9088 14 10.8134 14.0252 10.7289 14.073C10.6445 14.1208 10.5738 14.1896 10.5238 14.2728V14.2728Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>65 Comments</span>
    </div>
  </div>

  <p className="Newsboxtext w-[376px] text-gray-900 font-medium text-[18px] leading-snug">
  Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.
  </p>

  <div className="flex items-center mt-[20px] gap-1 text-[#00B207] font-semibold text-[16px] ">
    <span>Read More</span>
    <svg className="mt-1 ms-1" width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 7.50049H1" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.9502 1.47549L16.0002 7.49949L9.9502 13.5245" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  </div>
</div>


        </div>
        <div className="Newsbox w-[424px] h-[494]">
         <div className="relative "> 
          <img src="../../../public/images/BlogMain.png" alt="LatestNewsImage" />
          <div className="Newsboxdate flex flex-col items-center justify-center bg-[#FFFFFFD9] rounded-[4px]   bottom-6 left-6 h-[58px] w-[58px] absolute">
            <span className="font-poppins font-medium text-[20px] text-gray-900">18</span>
      <span className="font-poppins font-medium text-[12px] text-gray-500">Nov</span>
          </div>
         </div>
         <div className=" p-[24px] bg-white rounded-b-md  shadow-sm font-poppins">

  <div className="flex items-center gap-4 text-gray-700 text-[14px] mb-[8px] font-normal">
    <div className="flex items-center gap-1">

      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.1582 11.675L11.1832 17.65C11.0284 17.805 10.8446 17.9279 10.6422 18.0118C10.4399 18.0956 10.223 18.1388 10.004 18.1388C9.78498 18.1388 9.5681 18.0956 9.36577 18.0118C9.16344 17.9279 8.97963 17.805 8.82484 17.65L1.6665 10.5V2.16666H9.99984L17.1582 9.32499C17.4686 9.63726 17.6428 10.0597 17.6428 10.5C17.6428 10.9403 17.4686 11.3627 17.1582 11.675V11.675Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M5.83301 6.33331H5.84134" stroke="#B3B3B3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>Food</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.0003 9.66667C11.8413 9.66667 13.3337 8.17428 13.3337 6.33333C13.3337 4.49238 11.8413 3 10.0003 3C8.15938 3 6.66699 4.49238 6.66699 6.33333C6.66699 8.17428 8.15938 9.66667 10.0003 9.66667Z" stroke="#B3B3B3" stroke-width="1.2"/>
<path d="M12.5002 12.1667H7.50019C5.19852 12.1667 3.13769 14.2917 4.65186 16.0242C5.68186 17.2025 7.38519 18 10.0002 18C12.6152 18 14.3177 17.2025 15.3477 16.0242C16.8627 14.2909 14.801 12.1667 12.5002 12.1667Z" stroke="#B3B3B3" stroke-width="1.2"/>
</svg>

      <span>By Admin</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5238 14.2728L9.48206 16.0087C9.43209 16.092 9.36139 16.1609 9.27687 16.2088C9.19234 16.2566 9.09686 16.2818 8.99972 16.2818C8.90258 16.2818 8.8071 16.2566 8.72257 16.2088C8.63804 16.1609 8.56735 16.092 8.51738 16.0087L7.47675 14.2728C7.42671 14.1895 7.35596 14.1206 7.27138 14.0728C7.1868 14.025 7.09128 13.9999 6.99413 14H2.8125C2.66332 14 2.52024 13.9407 2.41475 13.8352C2.30926 13.7298 2.25 13.5867 2.25 13.4375V4.4375C2.25 4.28832 2.30926 4.14524 2.41475 4.03975C2.52024 3.93426 2.66332 3.875 2.8125 3.875H15.1875C15.3367 3.875 15.4798 3.93426 15.5852 4.03975C15.6907 4.14524 15.75 4.28832 15.75 4.4375V13.4375C15.75 13.5867 15.6907 13.7298 15.5852 13.8352C15.4798 13.9407 15.3367 14 15.1875 14H11.0059C10.9088 14 10.8134 14.0252 10.7289 14.073C10.6445 14.1208 10.5738 14.1896 10.5238 14.2728V14.2728Z" stroke="#B3B3B3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      <span>65 Comments</span>
    </div>
  </div>

  <p className="Newsboxtext w-[376px] text-gray-900 font-medium text-[18px] leading-snug">
  Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.
  </p>

  <div className="flex items-center mt-[20px] gap-1 text-[#00B207] font-semibold text-[16px] ">
    <span>Read More</span>
    <svg className="mt-1 ms-1" width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 7.50049H1" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.9502 1.47549L16.0002 7.49949L9.9502 13.5245" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  </div>
</div>


        </div>
        
      </div>
      <Pagination totalPages={21} currentPage={page} onPageChange={setPage} />
</div>

</div>
  
  
  
  </>);
};

export default BlogMain;
