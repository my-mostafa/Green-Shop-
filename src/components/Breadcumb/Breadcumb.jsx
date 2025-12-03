import { Link, useParams } from "react-router-dom";

const Breadcumb = () => {

  let catpar = useParams ()
  
    return (
     <div className="w-full max-w-[1320px] mx-auto ">
       <div className="flex gap-2 ms-5 my-6">
        {/* ایکون خانه  */}
       <Link to="/"> <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4 10L12 3L20 10V20H15V16C15 15.2044 14.6839 14.4413 14.1213 13.8787C13.5587 13.3161 12.7956 13 12 13C11.2043 13 10.4413 13.3161 9.87868 13.8787C9.31607 14.4413 9 15.2044 9 16V20H4V10Z" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg></Link>

{/* ایکون ادرس فلش  */}
<svg className="mt-1.5" width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1 0.916661L5.08333 4.99999L1 9.08333" stroke="#666666" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
<Link to="/">
<span className="font-normal text-[16px] text-gray-600">
Categories
</span>
</Link>

{/* ایکون ادرس فلش  */}
<svg className="mt-1.5" width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1 0.916661L5.08333 4.99999L1 9.08333" stroke="#666666" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

<span className="font-normal text-[16px] text-[#00B207]">
{catpar.category}
</span>

      </div>
     </div>
    );
  };
  
  export default Breadcumb;