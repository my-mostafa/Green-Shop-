import { useState } from "react";
import { Link } from "react-router-dom";


const menuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    pathlink: "/user-dashboard",
    icon: (isActive) => (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        className={isActive ? "text-gray-900 fill-current" : "text-gray-200 fill-current"}
      >
        <path d="M21 21H13V15H21V21ZM11 21H3V11H11V21ZM21 13H13V3H21V13ZM11 9H3V3H11V9Z" />
      </svg>
    ),
  },
  {
    id: "order-history",
    label: "Order History",
    pathlink: "/order-history",
    icon: (isActive) => (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        className={isActive ? "text-gray-900 fill-current" : "text-gray-200 fill-current"}
      >
        <path d="M4 20V13H11L7.783 16.22C8.33247 16.7819 8.98837 17.2287 9.71241 17.5343C10.4364 17.8399 11.2141 17.9983 12 18C13.2393 17.9982 14.4475 17.6127 15.4589 16.8965C16.4702 16.1802 17.2349 15.1684 17.648 14H17.666C17.78 13.675 17.867 13.34 17.925 13H19.937C19.6934 14.9333 18.7527 16.7111 17.2913 18C15.83 19.2888 13.9485 20 12 20H11.99C10.9398 20.0032 9.89944 19.798 8.9291 19.3963C7.95876 18.9946 7.07772 18.4045 6.337 17.66L4 20ZM6.074 11H4.062C4.30548 9.06751 5.24564 7.29019 6.70616 6.00145C8.16667 4.7127 10.0472 4.00108 11.995 4.00004H12C13.0504 3.99671 14.0909 4.20183 15.0615 4.6035C16.032 5.00517 16.9132 5.59541 17.654 6.34004L20 4.00004V11H13L16.222 7.78004C15.672 7.21752 15.0153 6.77035 14.2903 6.46471C13.5654 6.15907 12.7867 6.0011 12 6.00004C10.7607 6.00187 9.55246 6.38738 8.54114 7.10361C7.52982 7.81985 6.76508 8.83166 6.352 10H6.334C6.219 10.325 6.132 10.66 6.075 11H6.074Z" />
      </svg>
    ),
  },
  {
    id: "wishlist",
    label: "Wishlist",
    pathlink: "/Wishlist",
    icon: (isActive) => (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        className={isActive ? "text-gray-900 stroke-current" : "text-gray-200 stroke-current"}
        fill="none"
        strokeWidth="1.5"
      >
        <path d="M11.9997 21.0538C-7.99987 9.99967 6.00011 -2.00033 11.9997 5.58772C18.0001 -2.00034 32.0001 9.99967 11.9997 21.0538Z" />
      </svg>
    ),
  },
  {
    id: "cart",
    label: "Shopping Cart",
    pathlink: "/shopping-cart",
    icon: (isActive) => (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        className={isActive ? "text-gray-900 stroke-current" : "text-gray-200 stroke-current"}
        fill="none"
        strokeWidth="1.5"
      >
        <path
          d="M8 10H5L3 21H21L19 10H16M8 10V7C8 4.79086 9.79086 3 12 3V3C14.2091 3 16 4.79086 16 7V10M8 10H16M8 10V13M16 10V13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
      id: "settings",
      label: "Settings",
      pathlink: "/settings",
      icon: (isActive) => (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          className={isActive ? "text-gray-900 fill-current" : "text-gray-200 fill-current"}
        >
          <path d="M13.8199 22H10.1799C9.95182 22 9.73059 21.9221 9.55289 21.7792C9.37519 21.6362 9.25169 21.4368 9.20288 21.214L8.79588 19.33C8.25294 19.0921 7.73812 18.7946 7.26088 18.443L5.42388 19.028C5.20645 19.0973 4.97183 19.0902 4.759 19.0078C4.54617 18.9254 4.36794 18.7727 4.25388 18.575L2.42988 15.424C2.31703 15.2261 2.27467 14.9958 2.30973 14.7708C2.34479 14.5457 2.45519 14.3392 2.62288 14.185L4.04788 12.885C3.98308 12.2961 3.98308 11.7019 4.04788 11.113L2.62288 9.816C2.45496 9.66177 2.3444 9.45507 2.30933 9.22978C2.27427 9.00449 2.31677 8.77397 2.42988 8.576L4.24988 5.423C4.36394 5.22532 4.54218 5.07259 4.755 4.99019C4.96783 4.90778 5.20245 4.90066 5.41988 4.97L7.25688 5.555C7.50088 5.375 7.75488 5.207 8.01788 5.055C8.26988 4.913 8.52988 4.784 8.79588 4.669L9.20388 2.787C9.25246 2.5642 9.37572 2.36469 9.55323 2.22155C9.73074 2.07841 9.95185 2.00024 10.1799 2H13.8199C14.0479 2.00024 14.269 2.07841 14.4465 2.22155C14.6241 2.36469 14.7473 2.5642 14.7959 2.787L15.2079 4.67C15.7505 4.9079 16.265 5.20539 16.7419 5.557L18.5799 4.972C18.7972 4.90292 19.0316 4.91017 19.2442 4.99256C19.4568 5.07495 19.6349 5.22753 19.7489 5.425L21.5689 8.578C21.8019 8.985 21.7209 9.5 21.3759 9.817L19.9509 11.117C20.0157 11.7059 20.0157 12.3001 19.9509 12.889L21.3759 14.189C21.7209 14.507 21.8009 15.021 21.5689 15.428L19.7489 18.581C19.6349 18.7785 19.4568 18.931 19.2442 19.0134C19.0316 19.0958 18.7972 19.1031 18.5799 19.034L16.7419 18.449C16.2651 18.8004 15.7506 19.0976 15.2079 19.335L14.7959 21.214C14.7471 21.4366 14.6238 21.6359 14.4463 21.7788C14.2688 21.9218 14.0478 21.9998 13.8199 22ZM7.61988 16.229L8.43988 16.829C8.62488 16.965 8.81788 17.09 9.01688 17.204C9.20488 17.313 9.39788 17.411 9.59588 17.5L10.5289 17.909L10.9859 20H13.0159L13.4729 17.908L14.4059 17.499C14.8129 17.319 15.1999 17.096 15.5589 16.833L16.3799 16.233L18.4209 16.883L19.4359 15.125L17.8529 13.682L17.9649 12.67C18.0149 12.227 18.0149 11.78 17.9649 11.338L17.8529 10.326L19.4369 8.88L18.4209 7.121L16.3799 7.771L15.5589 7.171C15.1997 6.90669 14.8131 6.68173 14.4059 6.5L13.4729 6.091L13.0159 4H10.9859L10.5269 6.092L9.59588 6.5C9.18807 6.67861 8.80136 6.90198 8.44288 7.166L7.62188 7.766L5.58188 7.116L4.56488 8.88L6.14788 10.321L6.03588 11.334C5.98588 11.777 5.98588 12.224 6.03588 12.666L6.14788 13.678L4.56488 15.121L5.57988 16.879L7.61988 16.229ZM11.9959 16C10.935 16 9.9176 15.5786 9.16746 14.8284C8.41731 14.0783 7.99588 13.0609 7.99588 12C7.99588 10.9391 8.41731 9.92172 9.16746 9.17157C9.9176 8.42143 10.935 8 11.9959 8C13.0568 8 14.0742 8.42143 14.8243 9.17157C15.5745 9.92172 15.9959 10.9391 15.9959 12C15.9959 13.0609 15.5745 14.0783 14.8243 14.8284C14.0742 15.5786 13.0568 16 11.9959 16ZM11.9959 10C11.6042 10.0004 11.2213 10.1158 10.8947 10.3318C10.568 10.5479 10.3119 10.855 10.1583 11.2153C10.0046 11.5755 9.9601 11.9729 10.0303 12.3583C10.1004 12.7436 10.2822 13.0998 10.5529 13.3828C10.8237 13.6657 11.1716 13.863 11.5534 13.95C11.9353 14.037 12.3343 14.01 12.7009 13.8724C13.0676 13.7347 13.3858 13.4924 13.616 13.1756C13.8462 12.8587 13.9783 12.4812 13.9959 12.09V12.49V12C13.9959 11.4696 13.7852 10.9609 13.4101 10.5858C13.035 10.2107 12.5263 10 11.9959 10Z" />
        </svg>
      ),
    },
    
  {
    id: "logout",
    label: "Log-out",
    pathlink: "/",
    icon: (isActive) => (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        className={isActive ? "text-gray-900 fill-current" : "text-gray-200 fill-current"}
      >
        <path d="M19 21H10C9.46957 21 8.96086 20.7893 8.58579 20.4142C8.21071 20.0391 8 19.5304 8 19V15H10V19H19V5H10V9H8V5C8 4.46957 8.21071 3.96086 8.58579 3.58579C8.96086 3.21071 9.46957 3 10 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21ZM12 16V13H3V11H12V8L17 12L12 16Z" />
      </svg>
    ),
  },
];


  export default function Settingmain () {
    const [active, setActive] = useState("dashboard");
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
  
    return (
      <>
      <div className="flex w-[1320px] mx-auto gap-6 mt-8 mb-[80px]">
      <div className="ms-6 w-[316px] h-[436px] rounded-[8px] border border-gray-200 ">
        <h2 className="pt-[24px] pl-[20px] pb-[16px] text-[20px] font-medium text-gray-900 mb-4">Navigation</h2>
        <ul>
          {menuItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`flex items-center gap-3 w-[312px] h-[56px] cursor-pointer border-l-4 transition-colors duration-200 ${
                isActive
                  ? "bg-gray-100 border-green-500 text-gray-900"
                  : "border-transparent text-gray-600"
              }`}
            >
              <div className="ml-[16px]">{item.icon(isActive)}</div>
              <Link to={item.pathlink}>
              <span
                className={`text-[16px] ${
                  isActive ? "text-gray-900" : "text-gray-600"
                }`}
              >
                {item.label}
              </span>
              </Link>
            </li>
            
            );
          })}
        </ul>
      </div>
    <div>
    <div className="w-[984px] h-[533px] border border-gray-200 rounded-lg p-6 flex justify-between bg-white">
      {/* Left Side - Form */}
      <div className="w-1/2 flex flex-col space-y-4">
        <h2 className="text-[20px] font-medium text-gray-900 mb-4 ">
          Account Settings
        </h2>
          <hr className="-ms-6 mb-6 w-[982px] text-gray-200" />
        <div>
          <label className="block text-[14px] font-normal text-gray-900 mb-1.5">
            First name
          </label>
          <input
            
            type="text"
            placeholder="Dianne"
            className="w-full h-[45px] border border-gray-200 rounded-md px-3"
          />
        </div>

        <div>
          <label className="block text-[14px] font-normal text-gray-900 mb-1.5 mt-5">
            Last Name
          </label>
          <input
            
            type="text"
            placeholder="Russell"
            className="w-full h-[45px] border border-gray-200 rounded-md px-3"
          />
        </div>

        <div>
          <label className="block text-[14px] font-normal text-gray-900 mb-1.5 mt-5">
            Email
          </label>
          <input
            
            type="email"
            placeholder="dianne.russell@gmail.com"
            className="w-full h-[45px] border border-gray-200 rounded-md px-3"
          />
        </div>

        <div>
          <label className="block text-[14px] font-normal text-gray-900 mb-1.5 mt-5">
            Phone Number
          </label>
          <input
            
            type="tel"
            placeholder="(603) 555-0123"
            className="w-full h-[45px] border border-gray-200 rounded-md px-3"
          />
        </div>

        <button className="w-[167px] h-[45px] bg-[#00B207] text-white rounded-full mt-4">
          Save Changes
        </button>
      </div>

      {/* Right Side - Image */}
      <div className="flex flex-col items-center justify-center ">
        <img
          src="../../../public/images/Imagesetting.png"  // اینجا همون عکسی که گذاشتی
          alt="Profile"
          className="w-[224px] h-[224px] rounded-full object-cover"
        />
        <button className="w-[159px] h-[45px] border mt-[20px] border-[#00B207] text-[#00B207] bg-white rounded-full">
          Chose Image
        </button>
      </div>
    
    </div>
    <div className="w-[984px] border border-gray-200 mt-6 rounded-lg p-6 bg-white">
  {/* Title */}
  <h2 className="text-[20px] font-medium text-gray-900 mb-4">
    Billing Address
  </h2>
  <hr className="-ms-6 mb-6 w-[982px] text-gray-200" />

  {/* Form */}
  <div className="grid grid-cols-3 gap-6">
    {/* First Name */}
    <div>
      <label className="block text-[14px] font-normal text-gray-900 mb-1.5">
        First name
      </label>
      <input
        type="text"
        placeholder="Dianne"
        className="w-full h-[45px] border border-gray-200 rounded-md px-3"
      />
    </div>

    {/* Last Name */}
    <div>
      <label className="block text-[14px] font-normal text-gray-900 mb-1.5">
        Last name
      </label>
      <input
        type="text"
        placeholder="Dianne"
        className="w-full h-[45px] border border-gray-200 rounded-md px-3"
      />
    </div>

    {/* Company Name */}
    <div>
      <label className="block text-[14px] font-normal text-gray-900 mb-1.5">
        Company Name <span className="text-gray-400">(optional)</span>
      </label>
      <input
        type="text"
        placeholder="Zakirsoft"
        className="w-full h-[45px] border border-gray-200 rounded-md px-3"
      />
    </div>
  </div>

  {/* Street Address */}
  <div className="mt-6">
    <label className="block text-[14px] font-normal text-gray-900 mb-1.5">
      Street Address
    </label>
    <input
      type="text"
      placeholder="4140 Parl"
      className="w-full h-[45px] border border-gray-200 rounded-md px-3 focus:outline-none focus:ring-1 focus:ring-[#00B207]"
    />
  </div>

  {/* Country / Region, State, Zip Code */}
  <div className="grid grid-cols-3 gap-6 mt-6">
    <div>
      <label className="block text-[14px] font-normal text-gray-900 mb-1.5">
        Country / Region
      </label>
      <select className="w-full h-[45px] border border-gray-200 rounded-md px-3">
        <option>United States</option>
        <option>United </option>
        <option> States</option>
      </select>
    </div>

    <div>
      <label className="block text-[14px] font-normal text-gray-900 mb-1.5">
        States
      </label>
      <select className="w-full h-[45px] border border-gray-200 rounded-md px-3">
        <option>Washington DC</option>
        <option> DC</option>
        <option>Washington </option>
      </select>
    </div>

    <div>
      <label className="block text-[14px] font-normal text-gray-900 mb-1.5">
        Zip Code
      </label>
      <input
        type="text"
        placeholder="20033"
        className="w-full h-[45px] border border-gray-200 rounded-md px-3"
      />
    </div>
  </div>

  {/* Email & Phone */}
  <div className="grid grid-cols-2 gap-6 mt-6">
    <div>
      <label className="block text-[14px] font-normal text-gray-900 mb-1.5">
        Email
      </label>
      <input
        type="email"
        placeholder="dianne.russell@gmail.com"
        className="w-full h-[45px] border border-gray-200 rounded-md px-3"
      />
    </div>

    <div>
      <label className="block text-[14px] font-normal text-gray-900 mb-1.5">
        Phone
      </label>
      <input
        type="tel"
        placeholder="(603) 555-0123"
        className="w-full h-[45px] border border-gray-200 rounded-md px-3"
      />
    </div>
  </div>

  {/* Save Button */}
  <button className="w-[167px] h-[45px] bg-[#00B207] text-white rounded-full mt-6">
    Save Changes
  </button>
</div>
<div className="w-[984px] border border-gray-200 rounded-lg p-6 mt-6 bg-white">
      {/* Title */}
      <h2 className="text-[20px] font-medium text-gray-900 mb-4">
        Change Password
      </h2>
      <hr className="-ms-6 mb-6 w-[982px] text-gray-200" />

      {/* Current Password */}
      <div className="mb-6 relative">
        <label className="block text-[14px] font-normal text-gray-900 mb-1.5">
          Current Password
        </label>
        <input
          type={showCurrent ? "text" : "password"}
          placeholder="Password"
          className="w-full h-[45px] border border-gray-200 rounded-md px-3 pr-10"
        />
        <button
          type="button"
          onClick={() => setShowCurrent(!showCurrent)}
          className="absolute right-3 top-9 text-gray-500"
        >
          {!showCurrent ? (
            // Eye Open
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.66663 10.5003C1.66663 10.5003 4.69663 4.66699 9.99996 4.66699C15.3033 4.66699 18.3333 10.5003 18.3333 10.5003C18.3333 10.5003 15.3033 16.3337 9.99996 16.3337C4.69663 16.3337 1.66663 10.5003 1.66663 10.5003Z"
                stroke="#1A1A1A"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 13C10.663 13 11.2989 12.7366 11.7678 12.2678C12.2366 11.7989 12.5 11.163 12.5 10.5C12.5 9.83696 12.2366 9.20107 11.7678 8.73223C11.2989 8.26339 10.663 8 10 8C9.33696 8 8.70107 8.26339 8.23223 8.73223C7.76339 9.20107 7.5 9.83696 7.5 10.5C7.5 11.163 7.76339 11.7989 8.23223 12.2678C8.70107 12.7366 9.33696 13 10 13V13Z"
                stroke="#1A1A1A"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            // Eye Closed
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.66663 10.5003C1.66663 10.5003 4.69663 4.66699 9.99996 4.66699C15.3033 4.66699 18.3333 10.5003 18.3333 10.5003C18.3333 10.5003 15.3033 16.3337 9.99996 16.3337C4.69663 16.3337 1.66663 10.5003 1.66663 10.5003Z"
                stroke="#1A1A1A"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 13C10.663 13 11.2989 12.7366 11.7678 12.2678C12.2366 11.7989 12.5 11.163 12.5 10.5C12.5 9.83696 12.2366 9.20107 11.7678 8.73223C11.2989 8.26339 10.663 8 10 8C9.33696 8 8.70107 8.26339 8.23223 8.73223C7.76339 9.20107 7.5 9.83696 7.5 10.5C7.5 11.163 7.76339 11.7989 8.23223 12.2678C8.70107 12.7366 9.33696 13 10 13V13Z"
                stroke="#1A1A1A"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3 16C6 13 14 8 17 5"
                stroke="#1A1A1A"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {/* New & Confirm Password */}
      <div className="grid grid-cols-2 gap-6">
        {/* New Password */}
        <div className="relative">
          <label className="block text-[14px] font-normal text-gray-900 mb-1.5">
            New Password
          </label>
          <input
            type={showNew ? "text" : "password"}
            placeholder="Password"
            className="w-full h-[45px] border border-gray-200 rounded-md px-3 pr-10"
          />
          <button
            type="button"
            onClick={() => setShowNew(!showNew)}
            className="absolute right-3 top-9 text-gray-500"
          >
            {!showNew ? (
              // Eye Open
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.66663 10.5003C1.66663 10.5003 4.69663 4.66699 9.99996 4.66699C15.3033 4.66699 18.3333 10.5003 18.3333 10.5003C18.3333 10.5003 15.3033 16.3337 9.99996 16.3337C4.69663 16.3337 1.66663 10.5003 1.66663 10.5003Z"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 13C10.663 13 11.2989 12.7366 11.7678 12.2678C12.2366 11.7989 12.5 11.163 12.5 10.5C12.5 9.83696 12.2366 9.20107 11.7678 8.73223C11.2989 8.26339 10.663 8 10 8C9.33696 8 8.70107 8.26339 8.23223 8.73223C7.76339 9.20107 7.5 9.83696 7.5 10.5C7.5 11.163 7.76339 11.7989 8.23223 12.2678C8.70107 12.7366 9.33696 13 10 13V13Z"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              // Eye Closed
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.66663 10.5003C1.66663 10.5003 4.69663 4.66699 9.99996 4.66699C15.3033 4.66699 18.3333 10.5003 18.3333 10.5003C18.3333 10.5003 15.3033 16.3337 9.99996 16.3337C4.69663 16.3337 1.66663 10.5003 1.66663 10.5003Z"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 13C10.663 13 11.2989 12.7366 11.7678 12.2678C12.2366 11.7989 12.5 11.163 12.5 10.5C12.5 9.83696 12.2366 9.20107 11.7678 8.73223C11.2989 8.26339 10.663 8 10 8C9.33696 8 8.70107 8.26339 8.23223 8.73223C7.76339 9.20107 7.5 9.83696 7.5 10.5C7.5 11.163 7.76339 11.7989 8.23223 12.2678C8.70107 12.7366 9.33696 13 10 13V13Z"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 16C6 13 14 8 17 5"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <label className="block text-[14px] font-normal text-gray-900 mb-1.5">
            Confirm Password
          </label>
          <input
            type={showConfirm ? "text" : "password"}
            placeholder="Password"
            className="w-full h-[45px] border border-gray-200 rounded-md px-3 pr-10"
          />
          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            className="absolute right-3 top-9 text-gray-500"
          >
            {!showConfirm ? (
              // Eye Open
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.66663 10.5003C1.66663 10.5003 4.69663 4.66699 9.99996 4.66699C15.3033 4.66699 18.3333 10.5003 18.3333 10.5003C18.3333 10.5003 15.3033 16.3337 9.99996 16.3337C4.69663 16.3337 1.66663 10.5003 1.66663 10.5003Z"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 13C10.663 13 11.2989 12.7366 11.7678 12.2678C12.2366 11.7989 12.5 11.163 12.5 10.5C12.5 9.83696 12.2366 9.20107 11.7678 8.73223C11.2989 8.26339 10.663 8 10 8C9.33696 8 8.70107 8.26339 8.23223 8.73223C7.76339 9.20107 7.5 9.83696 7.5 10.5C7.5 11.163 7.76339 11.7989 8.23223 12.2678C8.70107 12.7366 9.33696 13 10 13V13Z"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              // Eye Closed
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.66663 10.5003C1.66663 10.5003 4.69663 4.66699 9.99996 4.66699C15.3033 4.66699 18.3333 10.5003 18.3333 10.5003C18.3333 10.5003 15.3033 16.3337 9.99996 16.3337C4.69663 16.3337 1.66663 10.5003 1.66663 10.5003Z"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 13C10.663 13 11.2989 12.7366 11.7678 12.2678C12.2366 11.7989 12.5 11.163 12.5 10.5C12.5 9.83696 12.2366 9.20107 11.7678 8.73223C11.2989 8.26339 10.663 8 10 8C9.33696 8 8.70107 8.26339 8.23223 8.73223C7.76339 9.20107 7.5 9.83696 7.5 10.5C7.5 11.163 7.76339 11.7989 8.23223 12.2678C8.70107 12.7366 9.33696 13 10 13V13Z"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 16C6 13 14 8 17 5"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Save Button */}
      <button className="w-[190px] h-[45px] bg-[#00B207] text-white rounded-full mt-6">
        Change Password
      </button>
    </div>

    </div>
      </div>
     
      
      
      
      </>
    );
  }  