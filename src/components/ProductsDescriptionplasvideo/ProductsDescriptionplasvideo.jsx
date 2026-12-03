import { useState } from "react";
import StarIcon from "../StarIcon/StarIcon";
import '../Productsnonetitle/Productsnonetitle.css'  // موقتی هست بعدا که بک اند اضافه شد و کامپوننت پرووداکن نو تایتل رو داینامیک کردی که بر اساس تعداد محصول داده بگیره این رو حذف میکنی و کامپوننت پروداکت نو تایتل رو اضافه میکنی و از اون پایین هم کد داینامیک رو بر میداری و جاش فقط کامپوننت میزاری  

const ProductsDescriptionPlusVideo = () => {
  const [activeTab, setActiveTab] = useState("Descriptions");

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

  const tabs = [
    "Descriptions",
    "Additional Information",
    "Customer Feedback",
  ];

  return (
    <div>
      {/* خط کم رنگ سراسری */}
      <div className="boderb mb-6">
        <div className="flex items-center justify-center gap-6 h-[56px]">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative pb-2 transition-colors duration-200 ${
                activeTab === tab ? "text-gray-900 font-medium" : "text-gray-500"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute left-[-10px] right-[-10px] -bottom-3.5 h-[3px] bg-[#20B526] rounded"></span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* محتوای تب‌ها */}
      <div>
        {activeTab === "Descriptions" && 
        <>
        <div className="grid grid-cols-2 w-[1300px] mx-auto">
      {/* متن اصلی */}
      <div className="w-[648px]">
      <p className="text-[14px] font-normal text-gray-500 leading-relaxed mb-3">
      Sed commodo aliquam dui ac porta. Fusce ipsum felis, imperdiet at posuere ac, viverra at mauris. Maecenas tincidunt ligula a sem vestibulum pharetra. Maecenas auctor tortor lacus, nec laoreet nisi porttitor vel. Etiam tincidunt metus vel dui interdum sollicitudin. Mauris sem ante, vestibulum nec orci vitae, aliquam mollis lacus. Sed et condimentum arcu, id molestie tellus. Nulla facilisi. Nam scelerisque vitae justo a convallis. Morbi urna ipsum, placerat quis commodo quis, egestas elementum leo. Donec convallis mollis enim. Aliquam id mi quam. Phasellus nec fringilla elit.
        <br /><br />
        Nulla mauris tellus, feugiat quis pharetra sed, gravida ac dui. Sed iaculis, metus faucibus elementum tincidunt, turpis mi viverra velit, pellentesque tristique neque mi eget nulla. Proin luctus elementum neque et pharetra
      </p>

      {/* لیست */}
      <ul className="text-[14px] font-normal text-gray-500 mb-3">
        <li className="flex mb-2.5">
          <span className="mr-2 mt-1 ">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_460_43048)">
                <rect width="20" height="20" rx="10" fill="#00B307"/>
                <path d="M14.4173 7.125L8.68815 12.8542L6.08398 10.25" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </g>
              <defs>
                <clipPath id="clip0_460_43048">
                  <rect width="20" height="20" fill="white"/>
                </clipPath>
              </defs>
            </svg>
          </span>
          100 g of fresh leaves provides.
        </li>
        <li className="flex mb-2.5">
          <span className="mr-2 mt-1 ">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_460_43048)">
                <rect width="20" height="20" rx="10" fill="#00B307"/>
                <path d="M14.4173 7.125L8.68815 12.8542L6.08398 10.25" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </g>
              <defs>
                <clipPath id="clip0_460_43048">
                  <rect width="20" height="20" fill="white"/>
                </clipPath>
              </defs>
            </svg>
          </span>
          Aliquam ac est at augue volutpat elementum.
        </li>
        <li className="flex mb-2.5">
          <span className="mr-2 mt-1 ">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_460_43048)">
                <rect width="20" height="20" rx="10" fill="#00B307"/>
                <path d="M14.4173 7.125L8.68815 12.8542L6.08398 10.25" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </g>
              <defs>
                <clipPath id="clip0_460_43048">
                  <rect width="20" height="20" fill="white"/>
                </clipPath>
              </defs>
            </svg>
          </span>
          Quisque nec enim eget sapien molestie.
        </li>
        <li className="flex mb-2.5">
          <span className="mr-2 mt-1 ">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_460_43048)">
                <rect width="20" height="20" rx="10" fill="#00B307"/>
                <path d="M14.4173 7.125L8.68815 12.8542L6.08398 10.25" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </g>
              <defs>
                <clipPath id="clip0_460_43048">
                  <rect width="20" height="20" fill="white"/>
                </clipPath>
              </defs>
            </svg>
          </span>
          Proin convallis odio volutpat finibus posuere.
        </li>
      </ul>

      {/* ادامه متن */}
      <p className="text-[14px] font-normal text-gray-500 leading-relaxed mb-8">
        Cras et diam maximus, accumsan sapien et, sollicitudin velit. Nulla blandit eros non turpis
        lobortis faculis at ut massa.
      </p>
      </div>

      {/* بخش ویژگی‌ها */}
      <div className="flex flex-col gap-4 items-end me-5">
        <div className="">
            <img src="../../../public/images/videotestdelete.png" alt="videotestdelete" />
        </div>
      <div className="flex h-20 w-[537px] rounded-[6px] border border-gray-200">
        {/* تخفیف 64% */}
        <div className="flex items-center my-3 ms-5">
          <div className="mr-4 mt-1 ">
            <svg width="32" height="33" viewBox="0 0 32 33" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_460_43081)">
                <path d="M28.0671 24.7501C28.326 24.7501 28.5359 24.5402 28.5359 24.2813V13.0313C28.5359 12.4718 28.3178 11.8995 27.9219 11.4198L24.4454 7.20769C24.2633 6.987 24.0539 6.801 23.8265 6.65287C23.8405 6.50962 23.8484 6.36494 23.8484 6.21887V0.968872C23.8484 0.709997 23.6385 0.500122 23.3797 0.500122C23.1208 0.500122 22.9109 0.709997 22.9109 0.968872C22.9109 0.968872 22.91 6.26356 22.9096 6.28593C22.7762 6.26231 22.6409 6.25012 22.5047 6.25012H16.4422C16.0154 6.25012 15.597 6.36987 15.2224 6.58994C15.2062 6.59575 15.1902 6.60225 15.1744 6.60994L10.605 8.83568C10.0987 9.08962 9.69392 9.51556 9.46498 10.035C9.46248 10.0407 9.46011 10.0464 9.45786 10.0521L7.56861 14.8441C7.47367 15.085 7.59192 15.3572 7.83279 15.4522C7.88923 15.4744 7.94736 15.4849 8.00461 15.4849C8.19148 15.4849 8.36811 15.3724 8.44079 15.188L10.3264 10.4052C10.4682 10.0884 10.7161 9.82887 11.0204 9.67612L13.4347 8.50019L11.0249 11.4199C10.6641 11.857 10.4734 12.4143 10.4734 13.0314V29.2189C10.4734 29.4074 10.49 29.592 10.52 29.7719L5.68992 27.6316C4.59879 27.1482 4.10429 25.864 4.58779 24.769C4.58986 24.7642 4.59186 24.7594 4.59386 24.7547L7.64904 17.1619C7.74567 16.9217 7.62936 16.6487 7.38917 16.5521C7.14886 16.4554 6.87598 16.5718 6.77929 16.8119L3.72679 24.3976C3.04042 25.9632 3.74942 27.7971 5.31011 28.4886L10.9741 30.9984C10.981 31.0014 10.9881 31.0037 10.9951 31.0064C11.57 31.9046 12.5639 32.5001 13.6922 32.5001H25.2547C27.0333 32.5001 28.5359 30.9974 28.5359 29.2188V26.4688C28.5359 26.2099 28.326 26.0001 28.0672 26.0001C27.8083 26.0001 27.5984 26.2099 27.5984 26.4688V29.2188C27.5984 30.4893 26.5251 31.5626 25.2547 31.5626H13.6922C12.4343 31.5626 11.4109 30.5112 11.4109 29.2188V13.0313C11.4109 12.6289 11.5243 12.2875 11.748 12.0166L15.2244 7.80444C15.548 7.41244 15.9919 7.18756 16.4422 7.18756H22.5047C22.593 7.18756 22.681 7.1965 22.7679 7.21337C22.4745 8.21406 21.7476 9.04906 20.766 9.4675C20.5094 9.03819 20.0401 8.75006 19.5046 8.75006C18.6947 8.75006 18.0359 9.40894 18.0359 10.2188C18.0359 11.0287 18.6947 11.6876 19.5046 11.6876C20.2535 11.6876 20.8729 11.1239 20.962 10.3986C22.2244 9.92112 23.179 8.90937 23.6044 7.67444C23.6452 7.7155 23.6847 7.75869 23.7224 7.80444L27.1989 12.0166C27.4565 12.3287 27.5984 12.6891 27.5984 13.0314V24.2814C27.5984 24.5402 27.8082 24.7501 28.0671 24.7501ZM19.5046 10.7501C19.2117 10.7501 18.9734 10.5117 18.9734 10.2188C18.9734 9.92587 19.2117 9.68756 19.5046 9.68756C19.7975 9.68756 20.0359 9.92587 20.0359 10.2188C20.0359 10.5117 19.7975 10.7501 19.5046 10.7501Z" fill="#00B307"/>
                <path d="M15.4424 25.4375C15.5623 25.4375 15.6823 25.3917 15.7738 25.3002L23.7738 17.3002C23.9569 17.1171 23.9569 16.8203 23.7738 16.6373C23.5908 16.4542 23.294 16.4542 23.111 16.6373L15.111 24.6373C14.8121 24.9159 15.0414 25.4517 15.4424 25.4375Z" fill="#00B307"/>
                <path d="M16.4414 20.5C17.5614 20.5 18.4727 19.5887 18.4727 18.4687C18.4727 17.3487 17.5614 16.4375 16.4414 16.4375H16.3789C15.2589 16.4375 14.3477 17.3487 14.3477 18.4687C14.3477 19.5887 15.2589 20.5 16.3789 20.5H16.4414ZM15.2852 18.4687C15.2852 17.8657 15.7758 17.375 16.3789 17.375H16.4414C17.0445 17.375 17.5352 17.8657 17.5352 18.4687C17.5352 19.0718 17.0445 19.5625 16.4414 19.5625H16.3789C15.7758 19.5625 15.2852 19.0718 15.2852 18.4687Z" fill="#00B307"/>
                <path d="M22.5039 25.4375H22.5664C23.6864 25.4375 24.5977 24.5262 24.5977 23.4062C24.5977 22.2862 23.6864 21.375 22.5664 21.375H22.5039C21.3839 21.375 20.4727 22.2862 20.4727 23.4062C20.4727 24.5262 21.3839 25.4375 22.5039 25.4375ZM22.5039 22.3125H22.5664C23.1695 22.3125 23.6602 22.8032 23.6602 23.4062C23.6602 24.0093 23.1695 24.5 22.5664 24.5H22.5039C21.9008 24.5 21.4102 24.0093 21.4102 23.4062C21.4102 22.8032 21.9008 22.3125 22.5039 22.3125Z" fill="#00B307"/>
              </g>
              <defs>
                <clipPath id="clip0_460_43081">
                  <rect width="32" height="32" fill="white" transform="translate(0 0.5)"/>
                </clipPath>
              </defs>
            </svg>
          </div>
          <div>
            <h3 className="text-[14px] font-medium text-gray-900 mb-1">64% Discount</h3>
            <p className="text-[14px] font-normal text-gray-500">Serve your 64% money with us</p>
          </div>
        </div>

        {/* 100% ارگانیک */}
        <div className="flex  items-center my-3 ms-5">
          <div className="mr-4 mt-1 ">
            <svg width="32" height="31" viewBox="0 0 32 31" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M31.9759 0.371204C31.9127 0.178579 31.7368 0.0453919 31.5343 0.0369544C30.5147 -0.00548309 27.7279 0.00182939 23.8822 0.985204C20.3025 1.90064 16.9433 3.40533 14.1675 5.3367C13.9472 5.49002 13.893 5.79283 14.0462 6.01314C14.1994 6.23345 14.5022 6.28777 14.7226 6.13452C17.4039 4.2687 20.6546 2.81377 24.1229 1.92683C25.4189 1.59545 26.7587 1.34389 28.029 1.18627C27.5082 1.4112 26.95 1.67439 26.369 1.98289C22.4401 4.06858 20.245 6.73552 19.032 8.8792C18.8726 8.16395 18.8289 7.34189 18.8286 6.97552C18.8285 6.7072 18.611 6.48977 18.3427 6.48977C18.0743 6.48977 17.8567 6.48977 17.8567 6.9757C17.8567 7.19077 17.8739 8.98302 18.4167 10.0878C17.6686 11.6852 16.9689 13.2821 16.2918 14.8286C16.0042 15.4855 15.7211 16.132 15.4404 16.7649C15.0026 15.9405 14.4256 14.4479 14.5839 12.4956C14.6055 12.2282 14.4063 11.9937 14.1387 11.972C13.872 11.9508 13.6368 12.1496 13.6151 12.4171C13.3877 15.2219 14.503 17.1801 14.9555 17.848C14.1074 19.7223 13.271 21.4484 12.3902 22.9217C11.9367 21.895 11.2263 19.9387 11.2263 17.7604C11.2263 17.492 11.0087 17.2745 10.7404 17.2745C10.472 17.2745 10.2544 17.492 10.2544 17.7604C10.2544 20.6498 11.372 23.1069 11.7742 23.8975C10.8119 25.3353 9.78436 26.4596 8.62367 27.1438C5.08779 23.3037 4.74292 16.0988 10.9201 9.42739C11.6223 8.66902 12.3929 7.94508 13.2107 7.27577C13.4184 7.10577 13.4489 6.79964 13.2789 6.59195C13.1089 6.38427 12.8027 6.35377 12.5951 6.5237C11.7429 7.22133 10.9394 7.97614 10.207 8.76708C3.69104 15.8043 4.05817 23.4746 7.79436 27.6765C4.54073 29.8661 0.514981 30.0029 0.472856 30.0041C0.204731 30.0113 -0.00683118 30.2344 0.000168815 30.5026C0.00710632 30.7665 0.223231 30.9758 0.485731 30.9758C0.490044 30.9758 0.494419 30.9757 0.498731 30.9756C0.685231 30.9707 4.97954 30.83 8.49723 28.3732C9.56311 29.2429 11.235 29.772 13.2621 29.772C15.557 29.772 18.3072 29.0937 21.148 27.4638C23.7798 25.9538 25.6666 23.6438 26.7561 20.5981C27.6891 17.9901 28.0037 14.8521 27.666 11.5234C27.0639 5.58933 29.3056 2.91164 31.8177 0.902017C31.9759 0.775329 32.0389 0.563829 31.9759 0.371204ZM27.6832 4.34633C26.7273 6.34727 26.4054 8.72702 26.699 11.6214C27.0222 14.8071 26.7255 17.798 25.8409 20.2707C24.8315 23.0926 23.0898 25.229 20.6643 26.6208C17.6035 28.377 15.0344 28.7749 13.418 28.7995C11.7655 28.8254 10.3365 28.4726 9.37767 27.8195C10.1757 27.3018 10.9084 26.6075 11.5969 25.7693C11.6348 25.7696 11.6757 25.7698 11.7214 25.7698C12.1986 25.7698 13.0877 25.7493 14.1367 25.6268C16.2354 25.3815 17.8898 24.8636 19.0541 24.0875C19.2774 23.9386 19.3377 23.6369 19.1889 23.4136C19.04 23.1904 18.7383 23.1301 18.515 23.2789C16.7214 24.4746 13.8324 24.7343 12.3412 24.7856C13.2865 23.4374 14.1572 21.8185 15.0159 20.0255C15.8609 20.0234 18.104 19.8406 20.2367 18.1404C20.4465 17.9731 20.481 17.6673 20.3137 17.4575C20.1464 17.2476 19.8407 17.2132 19.6309 17.3805C18.0646 18.6291 16.407 18.9518 15.4841 19.0291C16.0444 17.8166 16.6045 16.5374 17.182 15.2185C17.48 14.5377 17.7827 13.8468 18.0915 13.1512C18.1248 13.152 18.16 13.1525 18.197 13.1525C18.9295 13.1525 20.3882 12.9738 21.9912 11.7861C22.2068 11.6264 22.2521 11.322 22.0923 11.1064C21.9325 10.8908 21.6282 10.8455 21.4125 11.0053C20.4235 11.738 19.5133 12.0133 18.9238 12.1152C18.7809 12.14 18.6501 12.1556 18.5319 12.1656C18.8151 11.5371 19.1042 10.9065 19.401 10.2768C21.2114 6.43527 24.423 4.12058 26.7985 2.85527C27.8283 2.30677 28.7948 1.90214 29.5879 1.61302C28.8911 2.34727 28.2111 3.24133 27.6832 4.34633Z" fill="#00B307"/>
            </svg>
          </div>
          <div>
            <h3 className="text-[14px] font-medium text-gray-900 mb-1">100% Organic</h3>
            <p className="text-[14px] font-normal text-gray-500">100% Organic Vegetables</p>
          </div>
        </div>
      </div>
      </div>
    </div>
    <div className="flex items-center justify-center mb-[22px]">
      <h2 className="font-poppins font-semibold text-gray-900 text-[32px]">
      Related Products
      </h2>
    </div>

    {/* این موقتی هست بعدا خود کامپوننت رو میزاری وقتی داینامیک شد  */}
    <div className="grid py-4 grid-cols-4  w-full max-w-[1320px] mx-auto pb-[70px]">

<div className="productupcard">
<div className="productcard relative  rounded-[8px] m-3  border bg-white border-gray-100">
<div className="customiconwrapper">
<div className="customicon">

<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_2214_13084)">
<circle cx="24" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z" stroke="#1A1A1A" stroke-width="1.5"/>
</g>
<defs>
<filter id="filter0_d_2214_13084" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2214_13084"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2214_13084" result="shape"/>
</filter>
</defs>
</svg>

</div>
<div className="customicon">

<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="20" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

</div>
</div>
      <img className="p-[16px] absolute " src="../../../public/images/Tag.png" alt="Tag" />
      <img className="productimage " src="../../../public/images/ImagepaparShop.png" alt="ImagepaparShop" />
      <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
     <div>
     <span className="productname text-gray-700 block">Green Apple</span>
      <div className="flex justify-between ">
      <div className="mt-1.5">
      <span className=" me-0.5 text-gray-900 font-poppins font-medium">$14.99</span>
      <del className=" text-gray-400">$20.99</del>
      </div>
      <svg className="-mt-2.5 me-1 icobox" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle className="bgcolorico" cx="20" cy="20.5" r="20" fill="#F2F2F2"/>
<path d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333" stroke="#1A1A1A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
     </div>
     <div>
     <StarIcon rating={4}/>
     </div>
      </div>
  </div>
</div>
<div className="productupcard">
<div className="productcard relative  rounded-[8px] m-3  border bg-white border-gray-100">
<div className="customiconwrapper">
<div className="customicon">

<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_2214_13084)">
<circle cx="24" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z" stroke="#1A1A1A" stroke-width="1.5"/>
</g>
<defs>
<filter id="filter0_d_2214_13084" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2214_13084"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2214_13084" result="shape"/>
</filter>
</defs>
</svg>

</div>
<div className="customicon">

<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="20" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

</div>
</div>
      <img className="p-[16px] absolute hidden" src="../../../public/images/Tag.png" alt="Tag" />
      <img className="productimage " src="../../../public/images/ImagepaparShop.png" alt="ImagepaparShop" />
      <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
     <div>
     <span className="productname text-gray-700 block">Green Apple</span>
      <div className="flex justify-between ">
      <div className="mt-1.5">
      <span className=" me-0.5 text-gray-900 font-poppins font-medium">$14.99</span>
      <del className=" text-gray-400 hidden">$20.99</del>
      </div>
      <svg className="-mt-2.5 me-1 icobox" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle className="bgcolorico" cx="20" cy="20.5" r="20" fill="#F2F2F2"/>
<path d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333" stroke="#1A1A1A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
     </div>
     <div>
     <StarIcon rating={4}/>
     </div>
      </div>
  </div>
</div>
<div className="productupcard">
<div className="productcard relative  rounded-[8px] m-3  border bg-white border-gray-100">
<div className="customiconwrapper">
<div className="customicon">

<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_2214_13084)">
<circle cx="24" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z" stroke="#1A1A1A" stroke-width="1.5"/>
</g>
<defs>
<filter id="filter0_d_2214_13084" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2214_13084"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2214_13084" result="shape"/>
</filter>
</defs>
</svg>

</div>
<div className="customicon">

<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="20" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

</div>
</div>
      <img className="p-[16px] absolute hidden" src="../../../public/images/Tag.png" alt="Tag" />
      <img className="productimage " src="../../../public/images/ImagepaparShop.png" alt="ImagepaparShop" />
      <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
     <div>
     <span className="productname text-gray-700 block">Green Apple</span>
      <div className="flex justify-between ">
      <div className="mt-1.5">
      <span className=" me-0.5 text-gray-900 font-poppins font-medium">$14.99</span>
      <del className=" text-gray-400 hidden">$20.99</del>
      </div>
      <svg className="-mt-2.5 me-1 icobox" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle className="bgcolorico" cx="20" cy="20.5" r="20" fill="#F2F2F2"/>
<path d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333" stroke="#1A1A1A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
     </div>
     <div>
     <StarIcon rating={4}/>
     </div>
      </div>
  </div>
</div>
<div className="productupcard">
<div className="productcard relative  rounded-[8px] m-3  border bg-white border-gray-100">
<div className="customiconwrapper">
<div className="customicon">

<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_2214_13084)">
<circle cx="24" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z" stroke="#1A1A1A" stroke-width="1.5"/>
</g>
<defs>
<filter id="filter0_d_2214_13084" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2214_13084"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2214_13084" result="shape"/>
</filter>
</defs>
</svg>

</div>
<div className="customicon">

<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="20" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

</div>
</div>
      <img className="p-[16px] absolute hidden" src="../../../public/images/Tagblack.png" alt="Tagblack" />
      <img className="productimage " src="../../../public/images/ImagepaparShop.png" alt="ImagepaparShop" />
      <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
     <div>
     <span className="productname text-gray-700 block">Green Apple</span>
      <div className="flex justify-between ">
      <div className="mt-1.5">
      <span className=" me-0.5 text-gray-900 font-poppins font-medium">$14.99</span>
      <del className=" text-gray-400">$20.99</del>
      </div>
      <svg className="-mt-2.5 me-1 icobox" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle className="bgcolorico" cx="20" cy="20.5" r="20" fill="#F2F2F2"/>
<path d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333" stroke="#1A1A1A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
     </div>
     <div>
     <StarIcon rating={4}/>
     </div>
      </div>
  </div>
</div>
</div>  
    {/* این موقتی هست بعدا خود کامپوننت رو میزاری وقتی داینامیک شد  */}


        </>
        
        }
        {activeTab === "Additional Information" &&
         <>
        <div className="grid grid-cols-2 w-[1300px] mb-20 mx-auto">
      {/* متن اصلی */}
      <div className="">
      <div className="bg-white  border-gray-200 p-6 max-w-md w-full">
      {/* Weight */}
      <div className="flex mb-4">
        <div className="w-[112px]">
          <span className="text-gray-900 text-[14px] font-normal">Weight:</span>
        </div>
        <span className="text-gray-500 text-[14px] font-normal">03</span>
      </div>
      
      {/* Color */}
      <div className="flex mb-4">
        <div className="w-[112px]">
          <span className="text-gray-900 text-[14px] font-normal">Color:</span>
        </div>
        <span className="text-gray-500 text-[14px] font-normal">Green</span>
      </div>
      
      {/* Type */}
      <div className="flex mb-4">
        <div className="w-[112px]">
          <span className="text-gray-900 text-[14px] font-normal">Type:</span>
        </div>
        <span className="text-gray-500 text-[14px] font-normal">Organic</span>
      </div>
      
      {/* Category */}
      <div className="flex mb-4">
        <div className="w-[112px]">
          <span className="text-gray-900 text-[14px] font-normal">Category:</span>
        </div>
        <span className="text-gray-500 text-[14px] font-normal">Vegetables</span>
      </div>
      
      {/* Stock Status */}
      <div className="flex mb-4">
        <div className="w-[112px]">
          <span className="text-gray-900 text-[14px] font-normal">Stock Status:</span>
        </div>
        <span className="text-green-500 text-[14px] font-normal">Available (5,413)</span>
      </div>
      
      {/* Tags */}
      <div className="flex">
        <div className="w-[112px]">
          <span className="text-gray-900 text-[14px] font-normal">Tags:</span>
        </div>
        <div className="flex-1">
          <span className="text-gray-500 whitespace-nowrap ms-19 text-[14px] font-normal">Vegetables, Healthy, Chinese, Cabbage, Green Cabbage</span>
        </div>
      </div>
    </div>

     
      </div>

      {/* بخش ویژگی‌ها */}
      <div className="flex flex-col gap-4 items-end me-5">
        <div className="">
            <img src="../../../public/images/videotestdelete.png" alt="videotestdelete" />
        </div>
      <div className="flex h-20 w-[537px] rounded-[6px] border border-gray-200">
        {/* تخفیف 64% */}
        <div className="flex items-center my-3 ms-5">
          <div className="mr-4 mt-1 ">
            <svg width="32" height="33" viewBox="0 0 32 33" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_460_43081)">
                <path d="M28.0671 24.7501C28.326 24.7501 28.5359 24.5402 28.5359 24.2813V13.0313C28.5359 12.4718 28.3178 11.8995 27.9219 11.4198L24.4454 7.20769C24.2633 6.987 24.0539 6.801 23.8265 6.65287C23.8405 6.50962 23.8484 6.36494 23.8484 6.21887V0.968872C23.8484 0.709997 23.6385 0.500122 23.3797 0.500122C23.1208 0.500122 22.9109 0.709997 22.9109 0.968872C22.9109 0.968872 22.91 6.26356 22.9096 6.28593C22.7762 6.26231 22.6409 6.25012 22.5047 6.25012H16.4422C16.0154 6.25012 15.597 6.36987 15.2224 6.58994C15.2062 6.59575 15.1902 6.60225 15.1744 6.60994L10.605 8.83568C10.0987 9.08962 9.69392 9.51556 9.46498 10.035C9.46248 10.0407 9.46011 10.0464 9.45786 10.0521L7.56861 14.8441C7.47367 15.085 7.59192 15.3572 7.83279 15.4522C7.88923 15.4744 7.94736 15.4849 8.00461 15.4849C8.19148 15.4849 8.36811 15.3724 8.44079 15.188L10.3264 10.4052C10.4682 10.0884 10.7161 9.82887 11.0204 9.67612L13.4347 8.50019L11.0249 11.4199C10.6641 11.857 10.4734 12.4143 10.4734 13.0314V29.2189C10.4734 29.4074 10.49 29.592 10.52 29.7719L5.68992 27.6316C4.59879 27.1482 4.10429 25.864 4.58779 24.769C4.58986 24.7642 4.59186 24.7594 4.59386 24.7547L7.64904 17.1619C7.74567 16.9217 7.62936 16.6487 7.38917 16.5521C7.14886 16.4554 6.87598 16.5718 6.77929 16.8119L3.72679 24.3976C3.04042 25.9632 3.74942 27.7971 5.31011 28.4886L10.9741 30.9984C10.981 31.0014 10.9881 31.0037 10.9951 31.0064C11.57 31.9046 12.5639 32.5001 13.6922 32.5001H25.2547C27.0333 32.5001 28.5359 30.9974 28.5359 29.2188V26.4688C28.5359 26.2099 28.326 26.0001 28.0672 26.0001C27.8083 26.0001 27.5984 26.2099 27.5984 26.4688V29.2188C27.5984 30.4893 26.5251 31.5626 25.2547 31.5626H13.6922C12.4343 31.5626 11.4109 30.5112 11.4109 29.2188V13.0313C11.4109 12.6289 11.5243 12.2875 11.748 12.0166L15.2244 7.80444C15.548 7.41244 15.9919 7.18756 16.4422 7.18756H22.5047C22.593 7.18756 22.681 7.1965 22.7679 7.21337C22.4745 8.21406 21.7476 9.04906 20.766 9.4675C20.5094 9.03819 20.0401 8.75006 19.5046 8.75006C18.6947 8.75006 18.0359 9.40894 18.0359 10.2188C18.0359 11.0287 18.6947 11.6876 19.5046 11.6876C20.2535 11.6876 20.8729 11.1239 20.962 10.3986C22.2244 9.92112 23.179 8.90937 23.6044 7.67444C23.6452 7.7155 23.6847 7.75869 23.7224 7.80444L27.1989 12.0166C27.4565 12.3287 27.5984 12.6891 27.5984 13.0314V24.2814C27.5984 24.5402 27.8082 24.7501 28.0671 24.7501ZM19.5046 10.7501C19.2117 10.7501 18.9734 10.5117 18.9734 10.2188C18.9734 9.92587 19.2117 9.68756 19.5046 9.68756C19.7975 9.68756 20.0359 9.92587 20.0359 10.2188C20.0359 10.5117 19.7975 10.7501 19.5046 10.7501Z" fill="#00B307"/>
                <path d="M15.4424 25.4375C15.5623 25.4375 15.6823 25.3917 15.7738 25.3002L23.7738 17.3002C23.9569 17.1171 23.9569 16.8203 23.7738 16.6373C23.5908 16.4542 23.294 16.4542 23.111 16.6373L15.111 24.6373C14.8121 24.9159 15.0414 25.4517 15.4424 25.4375Z" fill="#00B307"/>
                <path d="M16.4414 20.5C17.5614 20.5 18.4727 19.5887 18.4727 18.4687C18.4727 17.3487 17.5614 16.4375 16.4414 16.4375H16.3789C15.2589 16.4375 14.3477 17.3487 14.3477 18.4687C14.3477 19.5887 15.2589 20.5 16.3789 20.5H16.4414ZM15.2852 18.4687C15.2852 17.8657 15.7758 17.375 16.3789 17.375H16.4414C17.0445 17.375 17.5352 17.8657 17.5352 18.4687C17.5352 19.0718 17.0445 19.5625 16.4414 19.5625H16.3789C15.7758 19.5625 15.2852 19.0718 15.2852 18.4687Z" fill="#00B307"/>
                <path d="M22.5039 25.4375H22.5664C23.6864 25.4375 24.5977 24.5262 24.5977 23.4062C24.5977 22.2862 23.6864 21.375 22.5664 21.375H22.5039C21.3839 21.375 20.4727 22.2862 20.4727 23.4062C20.4727 24.5262 21.3839 25.4375 22.5039 25.4375ZM22.5039 22.3125H22.5664C23.1695 22.3125 23.6602 22.8032 23.6602 23.4062C23.6602 24.0093 23.1695 24.5 22.5664 24.5H22.5039C21.9008 24.5 21.4102 24.0093 21.4102 23.4062C21.4102 22.8032 21.9008 22.3125 22.5039 22.3125Z" fill="#00B307"/>
              </g>
              <defs>
                <clipPath id="clip0_460_43081">
                  <rect width="32" height="32" fill="white" transform="translate(0 0.5)"/>
                </clipPath>
              </defs>
            </svg>
          </div>
          <div>
            <h3 className="text-[14px] font-medium text-gray-900 mb-1">64% Discount</h3>
            <p className="text-[14px] font-normal text-gray-500">Serve your 64% money with us</p>
          </div>
        </div>

        {/* 100% ارگانیک */}
        <div className="flex  items-center my-3 ms-5">
          <div className="mr-4 mt-1 ">
            <svg width="32" height="31" viewBox="0 0 32 31" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M31.9759 0.371204C31.9127 0.178579 31.7368 0.0453919 31.5343 0.0369544C30.5147 -0.00548309 27.7279 0.00182939 23.8822 0.985204C20.3025 1.90064 16.9433 3.40533 14.1675 5.3367C13.9472 5.49002 13.893 5.79283 14.0462 6.01314C14.1994 6.23345 14.5022 6.28777 14.7226 6.13452C17.4039 4.2687 20.6546 2.81377 24.1229 1.92683C25.4189 1.59545 26.7587 1.34389 28.029 1.18627C27.5082 1.4112 26.95 1.67439 26.369 1.98289C22.4401 4.06858 20.245 6.73552 19.032 8.8792C18.8726 8.16395 18.8289 7.34189 18.8286 6.97552C18.8285 6.7072 18.611 6.48977 18.3427 6.48977C18.0743 6.48977 17.8567 6.48977 17.8567 6.9757C17.8567 7.19077 17.8739 8.98302 18.4167 10.0878C17.6686 11.6852 16.9689 13.2821 16.2918 14.8286C16.0042 15.4855 15.7211 16.132 15.4404 16.7649C15.0026 15.9405 14.4256 14.4479 14.5839 12.4956C14.6055 12.2282 14.4063 11.9937 14.1387 11.972C13.872 11.9508 13.6368 12.1496 13.6151 12.4171C13.3877 15.2219 14.503 17.1801 14.9555 17.848C14.1074 19.7223 13.271 21.4484 12.3902 22.9217C11.9367 21.895 11.2263 19.9387 11.2263 17.7604C11.2263 17.492 11.0087 17.2745 10.7404 17.2745C10.472 17.2745 10.2544 17.492 10.2544 17.7604C10.2544 20.6498 11.372 23.1069 11.7742 23.8975C10.8119 25.3353 9.78436 26.4596 8.62367 27.1438C5.08779 23.3037 4.74292 16.0988 10.9201 9.42739C11.6223 8.66902 12.3929 7.94508 13.2107 7.27577C13.4184 7.10577 13.4489 6.79964 13.2789 6.59195C13.1089 6.38427 12.8027 6.35377 12.5951 6.5237C11.7429 7.22133 10.9394 7.97614 10.207 8.76708C3.69104 15.8043 4.05817 23.4746 7.79436 27.6765C4.54073 29.8661 0.514981 30.0029 0.472856 30.0041C0.204731 30.0113 -0.00683118 30.2344 0.000168815 30.5026C0.00710632 30.7665 0.223231 30.9758 0.485731 30.9758C0.490044 30.9758 0.494419 30.9757 0.498731 30.9756C0.685231 30.9707 4.97954 30.83 8.49723 28.3732C9.56311 29.2429 11.235 29.772 13.2621 29.772C15.557 29.772 18.3072 29.0937 21.148 27.4638C23.7798 25.9538 25.6666 23.6438 26.7561 20.5981C27.6891 17.9901 28.0037 14.8521 27.666 11.5234C27.0639 5.58933 29.3056 2.91164 31.8177 0.902017C31.9759 0.775329 32.0389 0.563829 31.9759 0.371204ZM27.6832 4.34633C26.7273 6.34727 26.4054 8.72702 26.699 11.6214C27.0222 14.8071 26.7255 17.798 25.8409 20.2707C24.8315 23.0926 23.0898 25.229 20.6643 26.6208C17.6035 28.377 15.0344 28.7749 13.418 28.7995C11.7655 28.8254 10.3365 28.4726 9.37767 27.8195C10.1757 27.3018 10.9084 26.6075 11.5969 25.7693C11.6348 25.7696 11.6757 25.7698 11.7214 25.7698C12.1986 25.7698 13.0877 25.7493 14.1367 25.6268C16.2354 25.3815 17.8898 24.8636 19.0541 24.0875C19.2774 23.9386 19.3377 23.6369 19.1889 23.4136C19.04 23.1904 18.7383 23.1301 18.515 23.2789C16.7214 24.4746 13.8324 24.7343 12.3412 24.7856C13.2865 23.4374 14.1572 21.8185 15.0159 20.0255C15.8609 20.0234 18.104 19.8406 20.2367 18.1404C20.4465 17.9731 20.481 17.6673 20.3137 17.4575C20.1464 17.2476 19.8407 17.2132 19.6309 17.3805C18.0646 18.6291 16.407 18.9518 15.4841 19.0291C16.0444 17.8166 16.6045 16.5374 17.182 15.2185C17.48 14.5377 17.7827 13.8468 18.0915 13.1512C18.1248 13.152 18.16 13.1525 18.197 13.1525C18.9295 13.1525 20.3882 12.9738 21.9912 11.7861C22.2068 11.6264 22.2521 11.322 22.0923 11.1064C21.9325 10.8908 21.6282 10.8455 21.4125 11.0053C20.4235 11.738 19.5133 12.0133 18.9238 12.1152C18.7809 12.14 18.6501 12.1556 18.5319 12.1656C18.8151 11.5371 19.1042 10.9065 19.401 10.2768C21.2114 6.43527 24.423 4.12058 26.7985 2.85527C27.8283 2.30677 28.7948 1.90214 29.5879 1.61302C28.8911 2.34727 28.2111 3.24133 27.6832 4.34633Z" fill="#00B307"/>
            </svg>
          </div>
          <div>
            <h3 className="text-[14px] font-medium text-gray-900 mb-1">100% Organic</h3>
            <p className="text-[14px] font-normal text-gray-500">100% Organic Vegetables</p>
          </div>
        </div>
      </div>
      </div>
    </div>
        <div className="flex items-center justify-center mb-[22px]">
      <h2 className="font-poppins font-semibold text-gray-900 text-[32px]">
      Related Products
      </h2>
    </div>

    {/* این موقتی هست بعدا خود کامپوننت رو میزاری وقتی داینامیک شد  */}
    <div className="grid py-4 grid-cols-4  w-full max-w-[1320px] mx-auto pb-[70px]">

<div className="productupcard">
<div className="productcard relative  rounded-[8px] m-3  border bg-white border-gray-100">
<div className="customiconwrapper">
<div className="customicon">

<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_2214_13084)">
<circle cx="24" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z" stroke="#1A1A1A" stroke-width="1.5"/>
</g>
<defs>
<filter id="filter0_d_2214_13084" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2214_13084"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2214_13084" result="shape"/>
</filter>
</defs>
</svg>

</div>
<div className="customicon">

<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="20" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

</div>
</div>
      <img className="p-[16px] absolute " src="../../../public/images/Tag.png" alt="Tag" />
      <img className="productimage " src="../../../public/images/ImagepaparShop.png" alt="ImagepaparShop" />
      <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
     <div>
     <span className="productname text-gray-700 block">Green Apple</span>
      <div className="flex justify-between ">
      <div className="mt-1.5">
      <span className=" me-0.5 text-gray-900 font-poppins font-medium">$14.99</span>
      <del className=" text-gray-400">$20.99</del>
      </div>
      <svg className="-mt-2.5 me-1 icobox" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle className="bgcolorico" cx="20" cy="20.5" r="20" fill="#F2F2F2"/>
<path d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333" stroke="#1A1A1A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
     </div>
     <div>
     <StarIcon rating={4}/>
     </div>
      </div>
  </div>
</div>
<div className="productupcard">
<div className="productcard relative  rounded-[8px] m-3  border bg-white border-gray-100">
<div className="customiconwrapper">
<div className="customicon">

<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_2214_13084)">
<circle cx="24" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z" stroke="#1A1A1A" stroke-width="1.5"/>
</g>
<defs>
<filter id="filter0_d_2214_13084" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2214_13084"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2214_13084" result="shape"/>
</filter>
</defs>
</svg>

</div>
<div className="customicon">

<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="20" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

</div>
</div>
      <img className="p-[16px] absolute hidden" src="../../../public/images/Tag.png" alt="Tag" />
      <img className="productimage " src="../../../public/images/ImagepaparShop.png" alt="ImagepaparShop" />
      <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
     <div>
     <span className="productname text-gray-700 block">Green Apple</span>
      <div className="flex justify-between ">
      <div className="mt-1.5">
      <span className=" me-0.5 text-gray-900 font-poppins font-medium">$14.99</span>
      <del className=" text-gray-400 hidden">$20.99</del>
      </div>
      <svg className="-mt-2.5 me-1 icobox" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle className="bgcolorico" cx="20" cy="20.5" r="20" fill="#F2F2F2"/>
<path d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333" stroke="#1A1A1A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
     </div>
     <div>
     <StarIcon rating={4}/>
     </div>
      </div>
  </div>
</div>
<div className="productupcard">
<div className="productcard relative  rounded-[8px] m-3  border bg-white border-gray-100">
<div className="customiconwrapper">
<div className="customicon">

<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_2214_13084)">
<circle cx="24" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z" stroke="#1A1A1A" stroke-width="1.5"/>
</g>
<defs>
<filter id="filter0_d_2214_13084" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2214_13084"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2214_13084" result="shape"/>
</filter>
</defs>
</svg>

</div>
<div className="customicon">

<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="20" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

</div>
</div>
      <img className="p-[16px] absolute hidden" src="../../../public/images/Tag.png" alt="Tag" />
      <img className="productimage " src="../../../public/images/ImagepaparShop.png" alt="ImagepaparShop" />
      <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
     <div>
     <span className="productname text-gray-700 block">Green Apple</span>
      <div className="flex justify-between ">
      <div className="mt-1.5">
      <span className=" me-0.5 text-gray-900 font-poppins font-medium">$14.99</span>
      <del className=" text-gray-400 hidden">$20.99</del>
      </div>
      <svg className="-mt-2.5 me-1 icobox" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle className="bgcolorico" cx="20" cy="20.5" r="20" fill="#F2F2F2"/>
<path d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333" stroke="#1A1A1A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
     </div>
     <div>
     <StarIcon rating={4}/>
     </div>
      </div>
  </div>
</div>
<div className="productupcard">
<div className="productcard relative  rounded-[8px] m-3  border bg-white border-gray-100">
<div className="customiconwrapper">
<div className="customicon">

<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_2214_13084)">
<circle cx="24" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z" stroke="#1A1A1A" stroke-width="1.5"/>
</g>
<defs>
<filter id="filter0_d_2214_13084" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2214_13084"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2214_13084" result="shape"/>
</filter>
</defs>
</svg>

</div>
<div className="customicon">

<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="20" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

</div>
</div>
      <img className="p-[16px] absolute hidden" src="../../../public/images/Tagblack.png" alt="Tagblack" />
      <img className="productimage " src="../../../public/images/ImagepaparShop.png" alt="ImagepaparShop" />
      <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
     <div>
     <span className="productname text-gray-700 block">Green Apple</span>
      <div className="flex justify-between ">
      <div className="mt-1.5">
      <span className=" me-0.5 text-gray-900 font-poppins font-medium">$14.99</span>
      <del className=" text-gray-400">$20.99</del>
      </div>
      <svg className="-mt-2.5 me-1 icobox" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle className="bgcolorico" cx="20" cy="20.5" r="20" fill="#F2F2F2"/>
<path d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333" stroke="#1A1A1A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
     </div>
     <div>
     <StarIcon rating={4}/>
     </div>
      </div>
  </div>
</div>
</div>  
    {/* این موقتی هست بعدا خود کامپوننت رو میزاری وقتی داینامیک شد  */}

        </>}

        {activeTab === "Customer Feedback" &&<>

        {/* w-[760px] h-[479px] */}

       <div className="w-[1320px] mx-auto ">

       <div className="  bg-white flex flex-col justify-between p-4">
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
          {item.name}
        </p>
        <StarIcon />
      </div>
      <p className="mt-3 -ms-14 text-[14px] text-gray-500 font-[Poppins] leading-[150%]">
        {item.message}
      </p>
    </div>

    {/* Time */}
    <p className="text-[14px] text-gray-500 font-[Poppins] text-right whitespace-nowrap">
      {item.time}
    </p>
  </div>
))}

    </div>

    {/* Load More button */}
    <div className="flex">
      <button className="w-[138px] h-[45px] px-8 py-[14px] rounded-[43px] bg-[#56AC591A] text-[#4ead51] font-[Poppins] text-[14px] font-medium">
        Load More
      </button>
    </div>
  </div>
  <div className="flex items-center justify-center mb-[22px]">
      <h2 className="font-poppins font-semibold mt-[80px] text-gray-900 text-[32px]">
      Related Products
      </h2>
    </div>

 {/* این موقتی هست بعدا خود کامپوننت رو میزاری وقتی داینامیک شد  */}
 <div className="grid py-4 grid-cols-4  w-full max-w-[1320px] mx-auto pb-[70px]">

<div className="productupcard">
<div className="productcard relative  rounded-[8px] m-3  border bg-white border-gray-100">
<div className="customiconwrapper">
<div className="customicon">

<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_2214_13084)">
<circle cx="24" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z" stroke="#1A1A1A" stroke-width="1.5"/>
</g>
<defs>
<filter id="filter0_d_2214_13084" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2214_13084"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2214_13084" result="shape"/>
</filter>
</defs>
</svg>

</div>
<div className="customicon">

<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="20" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

</div>
</div>
      <img className="p-[16px] absolute " src="../../../public/images/Tag.png" alt="Tag" />
      <img className="productimage " src="../../../public/images/ImagepaparShop.png" alt="ImagepaparShop" />
      <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
     <div>
     <span className="productname text-gray-700 block">Green Apple</span>
      <div className="flex justify-between ">
      <div className="mt-1.5">
      <span className=" me-0.5 text-gray-900 font-poppins font-medium">$14.99</span>
      <del className=" text-gray-400">$20.99</del>
      </div>
      <svg className="-mt-2.5 me-1 icobox" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle className="bgcolorico" cx="20" cy="20.5" r="20" fill="#F2F2F2"/>
<path d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333" stroke="#1A1A1A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
     </div>
     <div>
     <StarIcon rating={4}/>
     </div>
      </div>
  </div>
</div>
<div className="productupcard">
<div className="productcard relative  rounded-[8px] m-3  border bg-white border-gray-100">
<div className="customiconwrapper">
<div className="customicon">

<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_2214_13084)">
<circle cx="24" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z" stroke="#1A1A1A" stroke-width="1.5"/>
</g>
<defs>
<filter id="filter0_d_2214_13084" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2214_13084"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2214_13084" result="shape"/>
</filter>
</defs>
</svg>

</div>
<div className="customicon">

<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="20" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

</div>
</div>
      <img className="p-[16px] absolute hidden" src="../../../public/images/Tag.png" alt="Tag" />
      <img className="productimage " src="../../../public/images/ImagepaparShop.png" alt="ImagepaparShop" />
      <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
     <div>
     <span className="productname text-gray-700 block">Green Apple</span>
      <div className="flex justify-between ">
      <div className="mt-1.5">
      <span className=" me-0.5 text-gray-900 font-poppins font-medium">$14.99</span>
      <del className=" text-gray-400 hidden">$20.99</del>
      </div>
      <svg className="-mt-2.5 me-1 icobox" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle className="bgcolorico" cx="20" cy="20.5" r="20" fill="#F2F2F2"/>
<path d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333" stroke="#1A1A1A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
     </div>
     <div>
     <StarIcon rating={4}/>
     </div>
      </div>
  </div>
</div>
<div className="productupcard">
<div className="productcard relative  rounded-[8px] m-3  border bg-white border-gray-100">
<div className="customiconwrapper">
<div className="customicon">

<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_2214_13084)">
<circle cx="24" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z" stroke="#1A1A1A" stroke-width="1.5"/>
</g>
<defs>
<filter id="filter0_d_2214_13084" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2214_13084"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2214_13084" result="shape"/>
</filter>
</defs>
</svg>

</div>
<div className="customicon">

<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="20" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

</div>
</div>
      <img className="p-[16px] absolute hidden" src="../../../public/images/Tag.png" alt="Tag" />
      <img className="productimage " src="../../../public/images/ImagepaparShop.png" alt="ImagepaparShop" />
      <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
     <div>
     <span className="productname text-gray-700 block">Green Apple</span>
      <div className="flex justify-between ">
      <div className="mt-1.5">
      <span className=" me-0.5 text-gray-900 font-poppins font-medium">$14.99</span>
      <del className=" text-gray-400 hidden">$20.99</del>
      </div>
      <svg className="-mt-2.5 me-1 icobox" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle className="bgcolorico" cx="20" cy="20.5" r="20" fill="#F2F2F2"/>
<path d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333" stroke="#1A1A1A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
     </div>
     <div>
     <StarIcon rating={4}/>
     </div>
      </div>
  </div>
</div>
<div className="productupcard">
<div className="productcard relative  rounded-[8px] m-3  border bg-white border-gray-100">
<div className="customiconwrapper">
<div className="customicon">

<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_2214_13084)">
<circle cx="24" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z" stroke="#1A1A1A" stroke-width="1.5"/>
</g>
<defs>
<filter id="filter0_d_2214_13084" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2214_13084"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2214_13084" result="shape"/>
</filter>
</defs>
</svg>

</div>
<div className="customicon">

<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="20" cy="20" r="19.5" fill="white" stroke="#F2F2F2"/>
<path d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

</div>
</div>
      <img className="p-[16px] absolute hidden" src="../../../public/images/Tagblack.png" alt="Tagblack" />
      <img className="productimage " src="../../../public/images/ImagepaparShop.png" alt="ImagepaparShop" />
      <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
     <div>
     <span className="productname text-gray-700 block">Green Apple</span>
      <div className="flex justify-between ">
      <div className="mt-1.5">
      <span className=" me-0.5 text-gray-900 font-poppins font-medium">$14.99</span>
      <del className=" text-gray-400">$20.99</del>
      </div>
      <svg className="-mt-2.5 me-1 icobox" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle className="bgcolorico" cx="20" cy="20.5" r="20" fill="#F2F2F2"/>
<path d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333" stroke="#1A1A1A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
     </div>
     <div>
     <StarIcon rating={4}/>
     </div>
      </div>
  </div>
</div>
</div>  
    {/* این موقتی هست بعدا خود کامپوننت رو میزاری وقتی داینامیک شد  */}

  
       </div>
        
        
        
        
        </>}
      </div>
    </div>
  );
};

export default ProductsDescriptionPlusVideo;