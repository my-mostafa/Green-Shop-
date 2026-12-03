import { useState } from "react";
import Pagination from "../Pagination/Pagination"
import { Link } from "react-router-dom";
const orders = [
    { id: "#3933", date: "4 April, 2021", total: "$135.00", products: 5, status: "Processing" },
    { id: "#5045", date: "27 Mar, 2021", total: "$25.00", products: 1, status: "on the way" },
    { id: "#5028", date: "20 Mar, 2021", total: "$250.00", products: 4, status: "Completed" },
    { id: "#4600", date: "19 Mar, 2021", total: "$35.00", products: 1, status: "Completed" },
    { id: "#4152", date: "18 Mar, 2021", total: "$578.00", products: 13, status: "Completed" },
    { id: "#6811", date: "10 Mar, 2021", total: "$345.00", products: 7, status: "Completed" },
    { id: "#3536", date: "5 Mar, 2021", total: "$560.00", products: 2, status: "Completed" },
    { id: "#1374", date: "27 Feb, 2021", total: "$560.00", products: 2, status: "Completed" },
    { id: "#7791", date: "25 Feb, 2021", total: "$560.00", products: 2, status: "Completed" },
    { id: "#4846", date: "24 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#5948", date: "20 Feb, 2021", total: "$23.00", products: 1, status: "Completed" },
    { id: "#1577", date: "12 Oct, 2020", total: "$23.00", products: 1, status: "Completed" },
  ];

  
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

  export default function OrderHistorymain () {
    const [active, setActive] = useState("dashboard");
    const [page, setPage] = useState(1);

    const itemsPerPage = 12;
    const totalPages = Math.ceil(orders.length / itemsPerPage);
  
    const startIndex = (page - 1) * itemsPerPage;
    const currentOrders = orders.slice(startIndex, startIndex + itemsPerPage);
  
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
      <div className="flex w-[1320px] mx-auto gap-6">
      <div>
        {/* باکس اصلی */}
        <div className="ps-4 pt-6 rounded-[8px] border border-gray-200 w-[984px] h-[800px] flex flex-col">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[20px] font-medium text-gray-900">Order History</h2>
          </div>

          {/* Table → با grow تا وسط پر بشه */}
          <div className="w-full flex-1 overflow-auto">
            <table className="w-full table-fixed border-collapse">
              <thead>
                <tr className="bg-gray-100 ">
                  <th className="text-[12px] font-medium text-gray-700 text-left pl-4 py-2 w-[15%]">
                    ORDER ID
                  </th>
                  <th className="text-[12px] font-medium text-gray-700 text-left px-4 py-2 w-[20%]">
                    DATE
                  </th>
                  <th className="text-[12px] font-medium text-gray-700 text-left px-4 py-2 w-[25%]">
                    TOTAL
                  </th>
                  <th className="text-[12px] font-medium text-gray-700 text-left px-4 py-2 w-[20%]">
                    STATUS
                  </th>
                  <th className="text-[12px] font-medium text-gray-700 text-right pr-4 py-2 w-[20%]"></th>
                </tr>
              </thead>
              <tbody>
                {currentOrders.map((order, index) => (
                  <tr key={index}>
                    <td className="text-[14px] font-normal text-gray-800 pl-4 py-3">{order.id}</td>
                    <td className="text-[14px] font-normal text-gray-800 px-4 py-3">{order.date}</td>
                    <td className="text-[14px] font-normal text-gray-800 px-4 py-3">
                      <span className="font-medium">{order.total}</span> ({order.products}{" "}
                      {order.products > 1 ? "Products" : "Product"})
                    </td>
                    <td className="text-[14px] font-normal text-gray-800 px-4 py-3">{order.status}</td>
                    <td className="text-[14px] font-medium text-[#00B207] pr-4 py-3 cursor-pointer text-right">
                     <Link to="/order-details">View Details</Link> 
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination → همیشه پایین */}
          <div className="mt-auto -mb-8">
            <Pagination totalPages={totalPages} currentPage={page} onPageChange={setPage} />
          </div>
        </div>
      </div>
    </div>
      </div>
      </div>
     
      
      
      
      </>
    );
  }