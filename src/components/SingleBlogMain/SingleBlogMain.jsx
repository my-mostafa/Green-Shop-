import "./SingleBlogMain.css"
import { useState } from "react";

const SingleBlogMain = () => {
  const [email, setEmail] = useState("");
  const [isValidEmail, setIsValidEmail] = useState(false);
  const [active, setActive] = useState("Low fat");
  const reviews = [
    {
      id: 1,
      name: "Kristin Watson",
      avatar: "../../../public/images/avatar1.png",
      message: "Duis at ullamcorper nulla, eu dictum eros.",
      time: "2 min ago",
    },
    {
      id: 2,
      name: "Jane Cooper",
      avatar: "../../../public/images/avatar2.png",
      message:
        "Keep the soil evenly moist for the healthiest growth. If the sun gets too hot, Chinese cabbage tends to 'bolt' or go to seed; in long periods of heat, some kind of shade may be helpful. Watch out for snails, as they will harm the plants.",
      time: "30 Apr, 2021",
    },
    {
      id: 3,
      name: "Jacob Jones",
      avatar: "../../../public/images/avatar3.png",
      message:
        "Vivamus eget euismod magna. Nam sed lacinia nibh, et lacinia lacus.",
      time: "2 min ago",
    },
    {
      id: 4,
      name: "Ralph Edwards",
      avatar: "../../../public/images/avatar4.png",
      message:
        "200+ Canton Pak Choi Bok Choy Chinese Cabbage Seeds Heirloom Non-GMO Productive Brassica rapa VAR. chinensis, a.k.a. Canton's Choice, Bok Choi, from USA",
      time: "2 min ago",
    },
  ];
  const tagssingal = [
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

      const handleEmailChange = (e) => {
        const value = e.target.value;
        setEmail(value);
    
        // ساده‌ترین regex برای تست ایمیل
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setIsValidEmail(regex.test(value));
      };
  
  return (<div>
<div className="grid grid-cols-3 w-[1320px] mx-auto">
<div className="col-span-2 p-8">
  <div>
    <img className="w-[872px] h-[600px] rounded-[8px] " src="../../../public/images/Imagesingalblog.png" alt="Imagesingalblog" />
    <div className="flex mt-8 items-center gap-4 text-gray-700 text-[14px] mb-[8px] font-normal">
    <div className="flex items-center gap-1 ">

    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.1584 11.6753L11.1834 17.6503C11.0286 17.8053 10.8448 17.9282 10.6425 18.0121C10.4402 18.096 10.2233 18.1391 10.0042 18.1391C9.78522 18.1391 9.56834 18.096 9.36601 18.0121C9.16368 17.9282 8.97987 17.8053 8.82508 17.6503L1.66675 10.5003V2.16699H10.0001L17.1584 9.32533C17.4688 9.6376 17.6431 10.06 17.6431 10.5003C17.6431 10.9406 17.4688 11.3631 17.1584 11.6753V11.6753Z" stroke="#00B307" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M5.8335 6.33398H5.84183" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>


      <span>Food</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.99984 9.66667C11.8408 9.66667 13.3332 8.17428 13.3332 6.33333C13.3332 4.49238 11.8408 3 9.99984 3C8.15889 3 6.6665 4.49238 6.6665 6.33333C6.6665 8.17428 8.15889 9.66667 9.99984 9.66667Z" stroke="#00B307" stroke-width="1.2"/>
<path d="M12.4999 12.167H7.49995C5.19828 12.167 3.13745 14.292 4.65161 16.0245C5.68161 17.2028 7.38495 18.0003 9.99995 18.0003C12.6149 18.0003 14.3174 17.2028 15.3474 16.0245C16.8624 14.2912 14.8008 12.167 12.4999 12.167Z" stroke="#00B307" stroke-width="1.2"/>
</svg>


      <span>By Admin</span>
    </div>
    <div className="flex items-center gap-1">
    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5238 14.2728L9.48206 16.0087C9.43209 16.092 9.36139 16.1609 9.27687 16.2088C9.19234 16.2566 9.09686 16.2818 8.99972 16.2818C8.90258 16.2818 8.8071 16.2566 8.72257 16.2088C8.63804 16.1609 8.56735 16.092 8.51738 16.0087L7.47675 14.2728C7.42671 14.1895 7.35596 14.1206 7.27138 14.0728C7.1868 14.025 7.09128 13.9999 6.99413 14H2.8125C2.66332 14 2.52024 13.9407 2.41475 13.8352C2.30926 13.7298 2.25 13.5867 2.25 13.4375V4.4375C2.25 4.28832 2.30926 4.14524 2.41475 4.03975C2.52024 3.93426 2.66332 3.875 2.8125 3.875H15.1875C15.3367 3.875 15.4798 3.93426 15.5852 4.03975C15.6907 4.14524 15.75 4.28832 15.75 4.4375V13.4375C15.75 13.5867 15.6907 13.7298 15.5852 13.8352C15.4798 13.9407 15.3367 14 15.1875 14H11.0059C10.9088 14 10.8134 14.0252 10.7289 14.073C10.6445 14.1208 10.5738 14.1896 10.5238 14.2728V14.2728Z" stroke="#00B307" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>


      <span>65 Comments</span>
    </div>
  </div>

  <p className="w-[840px] text-gray-900 font-medium text-[30px] ">
  Maecenas tempor urna sed quam mollis, a placerat dui fringill Suspendisse.
  </p>

  <div className="flex items-center justify-between ">
    <div className="flex gap-3 mt-8">
      <img src="../../../public/images/avatar3.png" alt="avatar3" />
      <span className="flex flex-col">
        <span className="text-gray-900 font-medium text-[16px]">
        Cameron Williamson
        </span>
        <span className="font-normal text-[14px] text-gray-500 flex justify-between">
          <span>4 April, 2021</span>
          <span>.</span>
          <span>
          6 min read
          </span>
        </span>
      </span>
    </div>
    <div className="">
      <div className="flex items-center justify-center mt-5">
  <div className="socialIcon">
    <svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_53_1062)">
<path d="M22.9981 14.4888H24.6414V11.6268C24.3579 11.5878 23.3829 11.5 22.2474 11.5C19.8781 11.5 18.2551 12.9903 18.2551 15.7293V18.25H15.6406V21.4495H18.2551V29.5H21.4606V21.4503H23.9694L24.3676 18.2508H21.4599V16.0465C21.4606 15.1218 21.7096 14.4888 22.9981 14.4888Z" fill="#4D4D4D"/>
</g>
<defs>
<clipPath id="clip0_53_1062">
<rect width="18" height="18" fill="white" transform="translate(11 11.5)"/>
</clipPath>
</defs>
</svg>
  </div>
<div className="socialIcon">
  <svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M29 14.9189C28.3306 15.2125 27.6174 15.4071 26.8737 15.5016C27.6388 15.0449 28.2226 14.3271 28.4971 13.462C27.7839 13.8873 26.9964 14.1876 26.1571 14.3553C25.4799 13.6341 24.5146 13.1875 23.4616 13.1875C21.4186 13.1875 19.7739 14.8458 19.7739 16.8786C19.7739 17.1711 19.7986 17.4524 19.8594 17.7201C16.7915 17.5705 14.0769 16.1001 12.2533 13.8603C11.9349 14.4126 11.7481 15.0449 11.7481 15.7255C11.7481 17.0035 12.4062 18.1364 13.3872 18.7923C12.7944 18.781 12.2127 18.6089 11.72 18.3378C11.72 18.349 11.72 18.3636 11.72 18.3783C11.72 20.1715 12.9991 21.661 14.6765 22.0041C14.3761 22.0863 14.0487 22.1256 13.709 22.1256C13.4727 22.1256 13.2342 22.1121 13.0104 22.0626C13.4885 23.524 14.8453 24.5984 16.4585 24.6333C15.203 25.6154 13.6089 26.2071 11.8831 26.2071C11.5805 26.2071 11.2902 26.1936 11 26.1565C12.6346 27.2106 14.5719 27.8125 16.661 27.8125C23.4515 27.8125 27.164 22.1875 27.164 17.3118C27.164 17.1486 27.1584 16.9911 27.1505 16.8348C27.8829 16.315 28.4982 15.6659 29 14.9189Z" fill="#4D4D4D"/>
</svg>
</div>
<div className="socialIcon">
  <svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_53_1061)">
<path d="M20.2445 11.5C15.3111 11.5 12.6875 14.6614 12.6875 18.1086C12.6875 19.7073 13.5808 21.7008 15.0107 22.3331C15.2279 22.431 15.346 22.3894 15.3944 22.188C15.4371 22.035 15.625 21.2981 15.7161 20.9504C15.7443 20.8391 15.7296 20.7423 15.6396 20.6377C15.1649 20.0887 14.788 19.0885 14.788 18.1502C14.788 15.746 16.6994 13.4115 19.952 13.4115C22.7646 13.4115 24.7323 15.2386 24.7323 17.8521C24.7323 20.8053 23.1696 22.8484 21.1389 22.8484C20.015 22.8484 19.1779 21.9664 19.4434 20.8751C19.7641 19.5756 20.393 18.1783 20.393 17.2411C20.393 16.4007 19.9182 15.7055 18.9484 15.7055C17.8042 15.7055 16.8761 16.8384 16.8761 18.3594C16.8761 19.3259 17.2181 19.9784 17.2181 19.9784C17.2181 19.9784 16.0863 24.5506 15.8759 25.4045C15.5204 26.8502 15.9243 29.1914 15.9591 29.3928C15.9805 29.5042 16.1054 29.5391 16.1752 29.4479C16.2865 29.3017 17.6546 27.3497 18.0382 25.9389C18.1777 25.4248 18.7504 23.34 18.7504 23.34C19.1273 24.0207 20.2152 24.5911 21.374 24.5911C24.8212 24.5911 27.312 21.5613 27.312 17.8014C27.2997 14.1968 24.2148 11.5 20.2445 11.5Z" fill="#4D4D4D"/>
</g>
<defs>
<clipPath id="clip0_53_1061">
<rect width="18" height="18" fill="white" transform="translate(11 11.5)"/>
</clipPath>
</defs>
</svg>
</div>
<div className="socialIcon">
  <svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_53_1060)">
<path d="M28.982 16.7921C28.9398 15.8357 28.7852 15.1781 28.5636 14.6084C28.335 14.0036 27.9834 13.4621 27.5227 13.012C27.0726 12.5549 26.5276 12.1997 25.9298 11.9747C25.3568 11.7532 24.7027 11.5985 23.7463 11.5563C22.7827 11.5106 22.4768 11.5 20.033 11.5C17.5892 11.5 17.2833 11.5106 16.3233 11.5528C15.3669 11.5949 14.7094 11.7497 14.1397 11.9711C13.5348 12.1997 12.9934 12.5513 12.5433 13.012C12.0861 13.4621 11.7311 14.0072 11.506 14.6049C11.2844 15.1781 11.1297 15.8321 11.0876 16.7885C11.0418 17.752 11.0312 18.0579 11.0312 20.5018C11.0312 22.9456 11.0418 23.2515 11.084 24.2115C11.1262 25.1679 11.281 25.8254 11.5025 26.3952C11.7311 26.9999 12.0861 27.5414 12.5433 27.9915C12.9934 28.4486 13.5384 28.8038 14.1362 29.0288C14.7094 29.2504 15.3633 29.405 16.3199 29.4472C17.2797 29.4895 17.5857 29.5 20.0296 29.5C22.4734 29.5 22.7793 29.4895 23.7393 29.4472C24.6957 29.405 25.3532 29.2504 25.9228 29.0288C27.1325 28.5611 28.0889 27.6047 28.5566 26.3952C28.778 25.822 28.9328 25.1679 28.975 24.2115C29.0172 23.2515 29.0277 22.9456 29.0277 20.5018C29.0277 18.0579 29.0242 17.752 28.982 16.7921ZM27.3611 24.1412C27.3223 25.0202 27.1747 25.4949 27.0516 25.8114C26.7491 26.5956 26.1268 27.2179 25.3426 27.5204C25.0261 27.6435 24.548 27.7911 23.6724 27.8297C22.723 27.872 22.4382 27.8825 20.0366 27.8825C17.6349 27.8825 17.3466 27.872 16.4006 27.8297C15.5215 27.7911 15.0468 27.6435 14.7304 27.5204C14.3401 27.3762 13.9849 27.1476 13.6966 26.8487C13.3978 26.5568 13.1692 26.2052 13.025 25.815C12.9019 25.4985 12.7542 25.0202 12.7156 24.1447C12.6733 23.1953 12.6629 22.9104 12.6629 20.5088C12.6629 18.1071 12.6733 17.8188 12.7156 16.873C12.7542 15.9939 12.9019 15.5192 13.025 15.2027C13.1692 14.8124 13.3978 14.4573 13.7002 14.1688C13.992 13.87 14.3436 13.6414 14.7339 13.4973C15.0504 13.3742 15.5287 13.2266 16.4042 13.1878C17.3536 13.1457 17.6385 13.1351 20.04 13.1351C22.4452 13.1351 22.73 13.1457 23.6759 13.1878C24.555 13.2266 25.0297 13.3742 25.3462 13.4973C25.7364 13.6414 26.0916 13.87 26.3799 14.1688C26.6788 14.4607 26.9074 14.8124 27.0516 15.2027C27.1747 15.5192 27.3223 15.9973 27.3611 16.873C27.4032 17.8224 27.4138 18.1071 27.4138 20.5088C27.4138 22.9104 27.4032 23.1918 27.3611 24.1412Z" fill="#4D4D4D"/>
<path d="M20.0331 15.8778C17.4804 15.8778 15.4092 17.9489 15.4092 20.5017C15.4092 23.0546 17.4804 25.1257 20.0331 25.1257C22.586 25.1257 24.6571 23.0546 24.6571 20.5017C24.6571 17.9489 22.586 15.8778 20.0331 15.8778ZM20.0331 23.5012C18.377 23.5012 17.0337 22.158 17.0337 20.5017C17.0337 18.8455 18.377 17.5023 20.0331 17.5023C21.6894 17.5023 23.0326 18.8455 23.0326 20.5017C23.0326 22.158 21.6894 23.5012 20.0331 23.5012Z" fill="#4D4D4D"/>
<path d="M25.9199 15.695C25.9199 16.2911 25.4365 16.7745 24.8402 16.7745C24.2441 16.7745 23.7607 16.2911 23.7607 15.695C23.7607 15.0987 24.2441 14.6155 24.8402 14.6155C25.4365 14.6155 25.9199 15.0987 25.9199 15.695Z" fill="#4D4D4D"/>
</g>
<defs>
<clipPath id="clip0_53_1060">
<rect width="18" height="18" fill="white" transform="translate(11 11.5)"/>
</clipPath>
</defs>
</svg>
</div>
<div className="socialIcon">
<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15.8333 17.1667C14.9492 17.1667 14.1014 17.5179 13.4762 18.143C12.8511 18.7681 12.4999 19.6159 12.4999 20.5C12.4999 21.3841 12.8511 22.2319 13.4762 22.857C14.1014 23.4821 14.9492 23.8333 15.8333 23.8333H17.4999C17.7209 23.8333 17.9329 23.9211 18.0892 24.0774C18.2455 24.2337 18.3333 24.4457 18.3333 24.6667C18.3333 24.8877 18.2455 25.0996 18.0892 25.2559C17.9329 25.4122 17.7209 25.5 17.4999 25.5H15.8333C14.5072 25.5 13.2354 24.9732 12.2977 24.0355C11.36 23.0979 10.8333 21.8261 10.8333 20.5C10.8333 19.1739 11.36 17.9021 12.2977 16.9645C13.2354 16.0268 14.5072 15.5 15.8333 15.5H17.4999C17.7209 15.5 17.9329 15.5878 18.0892 15.7441C18.2455 15.9004 18.3333 16.1123 18.3333 16.3333C18.3333 16.5543 18.2455 16.7663 18.0892 16.9226C17.9329 17.0789 17.7209 17.1667 17.4999 17.1667H15.8333ZM21.6666 16.3333C21.6666 16.1123 21.7544 15.9004 21.9107 15.7441C22.0669 15.5878 22.2789 15.5 22.4999 15.5H24.1666C25.4927 15.5 26.7644 16.0268 27.7021 16.9645C28.6398 17.9021 29.1666 19.1739 29.1666 20.5C29.1666 21.8261 28.6398 23.0979 27.7021 24.0355C26.7644 24.9732 25.4927 25.5 24.1666 25.5H22.4999C22.2789 25.5 22.0669 25.4122 21.9107 25.2559C21.7544 25.0996 21.6666 24.8877 21.6666 24.6667C21.6666 24.4457 21.7544 24.2337 21.9107 24.0774C22.0669 23.9211 22.2789 23.8333 22.4999 23.8333H24.1666C25.0506 23.8333 25.8985 23.4821 26.5236 22.857C27.1487 22.2319 27.4999 21.3841 27.4999 20.5C27.4999 19.6159 27.1487 18.7681 26.5236 18.143C25.8985 17.5179 25.0506 17.1667 24.1666 17.1667H22.4999C22.2789 17.1667 22.0669 17.0789 21.9107 16.9226C21.7544 16.7663 21.6666 16.5543 21.6666 16.3333ZM15.8333 20.5C15.8333 20.279 15.921 20.067 16.0773 19.9107C16.2336 19.7545 16.4456 19.6667 16.6666 19.6667H23.3333C23.5543 19.6667 23.7662 19.7545 23.9225 19.9107C24.0788 20.067 24.1666 20.279 24.1666 20.5C24.1666 20.721 24.0788 20.933 23.9225 21.0893C23.7662 21.2455 23.5543 21.3333 23.3333 21.3333H16.6666C16.4456 21.3333 16.2336 21.2455 16.0773 21.0893C15.921 20.933 15.8333 20.721 15.8333 20.5Z" fill="#4D4D4D"/>
</svg>

</div>

</div>

</div>

  </div>
  <hr className="my-6 text-gray-200" />
  <h3 className="text-[18px] font-medium text-gray-900">Maecenas lacinia felis nec placerat sollicitudin. Quisque placerat dolor at scelerisque imperdiet. Phasellus tristique felis dolor.</h3>
  <h3 className="text-[16px] font-normal text-gray-500 mt-4">Maecenas elementum in risus sed condimentum. Duis convallis ante ac tempus maximus. Fusce malesuada sed velit ut dictum. Morbi faucibus vitae orci at euismod. Integer auctor augue in erat vehicula, quis fermentum ex finibus.</h3>
  <h3 className="text-[16px] font-normal text-gray-500 mt-4">Mauris pretium elit a dui pulvinar, in ornare sapien euismod. Nullam interdum nisl ante, id feugiat quam euismod commodo. Sed ultrices lectus ut iaculis rhoncus. Aenean non dignissim justo, at fermentum turpis. Sed molestie, ligula ut molestie ultrices, tellus ligula viverra neque, malesuada consectetur diam sapien volutpat risus.
Quisque eget tortor lobortis, facilisis metus eu, elementum est. Nunc sit amet erat quis ex convallis suscipit. ur ridiculus mus.</h3>

<div className="flex gap-6 mt-5">
  <img className="w-[424px] h-[326px]" src="../../../public/images/blogmain23.png" alt="blogmain23" />
  <img className="w-[424px] h-[326px]" src="../../../public/images/blogmain24.png" alt="blogmain24" />
</div>


  <h3 className="text-[16px] font-normal text-gray-500 mt-4">Sed dictum non nulla eu imperdiet. Duis elit libero, vulputate quis vehicula ut, vestibulum ut mauris. Nullam non felis varius dui rutrum rutrum in a nisi. Suspendisse elementum rutrum lorem sed luctus. Proin iaculis euismod metus non sollicitudin. Duis vel luctus lacus. Nullam faucibus iaculis convallis. In ullamcorper nibh ipsum, eget lacinia eros pulvinar a. Integer accumsan arcu nec faucibus ultricies.
  </h3>

<div className="relative">
<img className="mt-5 w-[872px] h-[250px] " src="../../../public/images/blogmain51.png" alt="blogmain51" />
<span className="flex flex-col absolute top-15 left-10">
  <span className="text-gray-400 text-[14px] font-medium">Summer Sales</span>
  <span className="text-white text-[36px] font-semibold mb-3.5">Fresh Fruit</span>
  <div className="flex items-center justify-center rounded-full bg-[#00B207] w-[152px] h-[45px]">
  <button className="flex items-center justify-center gap-3 font-semibold text-[14px] text-white">
    Shop Now
    <svg width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 7.50098H1" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.94995 1.47559L16 7.49959L9.94995 13.5246" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  </button>
</div>
</span>
<div className="rundedsinglepag absolute top-20 left-80">
<span className="flex items-center justify-center flex-col">
  <span className="text-gray-300 text-[11px] font-medium">up to</span>
  <span className="text-amber-500 text-[24px] font-semibold">56%</span>
  <span className="text-gray-300 text-[11px] font-medium">Off</span>
</span>
</div>
</div>
<div className="w-[872px] mx-auto ">
      {/* Title */}
      <h2 className="text-[24px] font-medium text-gray-900 mt-10 mb-4">
        Leave a Comment
      </h2>
      

      {/* Form */}
      <form className="space-y-5">
        {/* Full Name & Email */}
        <div className="grid grid-cols-2 gap-6">
          {/* Full Name */}
          <div className="flex flex-col">
            <label className="text-[14px] text-gray-900 mb-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Zakir Hossen"
              className="w-full border border-gray-300 rounded-md px-4 py-3 
                         text-[16px]  singlebloginput 
                         focus:outline-none focus:ring-1 focus:ring-gray-400"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="text-[14px] text-gray-900 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="zakirsoft.20@gl"
              className={`w-full border rounded-md px-4 py-3 text-[16px] 
                singlebloginput  focus:outline-none 
                focus:ring-1 ${
                  isValidEmail
                    ? "border-[#00B207] focus:ring-[#00B207]"
                    : "border-gray-300 focus:ring-gray-400"
                }`}
            />
          </div>
        </div>

        {/* Message */}
        <div className="flex flex-col mt-4">
          <label className="text-[14px] text-gray-900 mb-2">Message</label>
          <textarea
            placeholder="Write your comment here..."
            className="w-full border border-gray-300 rounded-md px-4 py-3 
                       text-[16px]  singlebloginput resize-none
                       h-32 focus:outline-none focus:ring-1 focus:ring-gray-400"
          />
        </div>

        {/* Save checkbox */}
        <div className="flex items-center space-x-2 mt-4">
          <input
            type="checkbox"
            id="saveInfo"
            className="w-4 h-4 border-gray-300 rounded me-1 "
          />
          <label
            htmlFor="saveInfo"
            className="text-[14px] text-gray-600 font-normal"
          >
            Save my name and email in this browser for the next time I comment.
          </label>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-[211px] mt-6 h-[51px] bg-[#00B207] text-white rounded-full 
                     text-[16px] font-medium hover:bg-green-600 transition"
        >
          Post Comments
        </button>
      </form>
    </div>
    <h2 className="text-[24px] font-medium text-gray-900 mt-10 mb-4">
        Comments
      </h2>
      <div className="bg-white flex flex-col justify-between mb-[94px]">
  <div className="space-y-6 overflow-y-auto pr-2">
    {reviews.map((item, index) => (
      <div
        key={item.id}
        className={`flex items-start justify-between mb-5 gap-4 pb-4 ${
          index !== reviews.length - 1 ? "border-b border-gray-200" : ""
        }`}
      >
        {/* Avatar */}
        <img
          src={item.avatar}
          alt={item.name}
          className="w-[41px] h-[41px] rounded-full object-cover"
        />

        {/* Content */}
        <div className="flex-1">
          <div className="">
            <p className="font-[500] mb-1 text-[14px] text-gray-900 font-[Poppins]">
              {item.name} • <span className="font-normal text-[14px] text-gray-400">{item.time}</span>
            </p>
          </div>
          <p className="text-[14px] text-gray-500 font-[Poppins] leading-[150%]">
            {item.message}
          </p>
        </div>
      </div>
    ))}
  </div>

  {/* Load More button */}
  <div className="flex font-semibold">
    <button className="w-[138px] h-[45px]   rounded-[43px] text-[#00B207] border-[#00B207] border font-[Poppins] text-[14px] ">
      Load More
    </button>
  </div>
</div>




  </div>
  
</div>




<div className="col-span-1 mt-8">
  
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
      {tagssingal.map((tag, index) => {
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
</div>
    
    
  </div>);
};

export default SingleBlogMain;
