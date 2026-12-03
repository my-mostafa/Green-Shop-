import { useState } from "react";
import "./Checkoutmain.css"; 

const Checkoutmain = ({ products }) => {
  const [payment, setPayment] = useState("cash");

  // محاسبه subtotal
  const subtotal = products.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  // شرط داینامیک برای هزینه ارسال
  const shippingThreshold = 100; // آستانه ارسال رایگان
  const shippingCost = 10; // هزینه ثابت ارسال در صورت غیررایگان
  const shipping = subtotal > shippingThreshold ? 0 : shippingCost;

  // محاسبه total
  const total = subtotal + shipping;

  return (
   <div className="grid grid-cols-3 w-[1320px] mx-auto">
     
     <div className="CheckoutmainContainer col-span-2 mb-8">
      <div className="CheckoutmainCard">
        {/* Heading */}
        <h1 className="CheckoutmainHeading">Billing Information</h1>

        {/* First row: first name / last name / company */}
        <div className="CheckoutmainGrid3">
          <div>
            <label className="CheckoutmainLabel">First name</label>
            <input
              placeholder="Your first name"
              className="CheckoutmainInput"
            />
          </div>

          <div>
            <label className="CheckoutmainLabel">Last name</label>
            <input
              placeholder="Your last name"
              className="CheckoutmainInput"
            />
          </div>

          <div>
            <label className="CheckoutmainLabel">
              Company Name <span className="CheckoutmainLabelOptional">(optional)</span>
            </label>
            <input
              placeholder="Company name"
              className="CheckoutmainInput"
            />
          </div>
        </div>

        {/* Street Address */}
        <div style={{ marginTop: "1rem" }}>
          <label className="CheckoutmainLabel">Street Address</label>
          <input
            placeholder="Street Address"
            className="CheckoutmainInput"
          />
        </div>

        {/* Country / States / Zip */}
        <div className="CheckoutmainGrid3" style={{ marginTop: "1rem" }}>
          <div>
            <label className="CheckoutmainLabel">Country / Region</label>
            <select className="CheckoutmainSelect" required defaultValue="">
              <option value="" disabled hidden>
                Select
              </option>
              <option>United States</option>
              <option>Canada</option>
            </select>
          </div>

          <div>
            <label className="CheckoutmainLabel">States</label>
            <select className="CheckoutmainSelect" required defaultValue="">
              <option value="" disabled hidden>
                Select
              </option>
              <option>California</option>
              <option>New York</option>
            </select>
          </div>

          <div>
            <label className="CheckoutmainLabel">Zip Code</label>
            <input
              placeholder="Zip Code"
              className="CheckoutmainInput"
            />
          </div>
        </div>

        {/* Email / Phone */}
        <div className="CheckoutmainGrid2" style={{ marginTop: "1rem" }}>
          <div>
            <label className="CheckoutmainLabel">Email</label>
            <input
              placeholder="Email Address"
              className="CheckoutmainInput"
            />
          </div>

          <div>
            <label className="CheckoutmainLabel">Phone</label>
            <input
              placeholder="Phone number"
              className="CheckoutmainInput"
            />
          </div>
        </div>

        {/* Checkbox */}
        <div className="CheckoutmainFlexCenterGap">
          <input type="checkbox" id="ship" className="CheckoutmainCheckbox accent-[#00B207]" />
          <label htmlFor="ship" className="CheckoutmainLabel mt-2 -ms-4">
            Ship to a different address
          </label>
        </div>

        <hr className="CheckoutmainDivider" />

        {/* Additional Info */}
        <h2 className="CheckoutmainHeading">Additional Info</h2>
        <div style={{ marginTop: "1.25rem" }}>
          <label className="CheckoutmainLabel">Order Notes (Optional)</label>
          <textarea
            placeholder="Notes about your order, e.g. special notes for delivery"
            className="CheckoutmainTextarea"
          />
        </div>
      </div>
    </div>
    <div className="w-[424px] h-[580px] col-span-1 mt-10 bg-white border border-gray-200 rounded-xl  p-6 flex flex-col justify-between">
      {/* Order Summary */}
      <div>
        <h2 className="text-[20px] font-medium text-gray-900 mb-4">
          Order Summary
        </h2>

        {/* Items */}
        <div className="space-y-4">
          {products.map((item, index) => (
            <div key={index} className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-[60px] h-[60px]"
                />
                <span className="text-[14px] text-gray-900 font-normal">
                  {item.name} × {item.qty}
                </span>
              </div>
              <span className="text-[14px] font-medium text-gray-900">
                ${(item.price * item.qty).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        {/* Subtotal / Shipping / Total */}
        <div className="mt-6 flex flex-col gap-3">
          <div className="flex justify-between text-[14px] text-gray-900">
            <span className="font-normal text-gray-700">Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
            <hr className="text-gray-200" />
          <div className="flex justify-between text-[14px] text-gray-900">
            <span className="font-normal text-gray-700">Shipping:</span>
            {shipping === 0 ? (
              <span className="text-[#00B207] font-medium">Free</span>
            ) : (
              <span>${shipping.toFixed(2)}</span>
            )}
          </div>
              <hr className="text-gray-200" />
          <div className="flex justify-between items-center pt-2">
            <span className="text-[16px] font-medium text-gray-700">Total:</span>
            <span className="text-[18px]  text-gray-900 font-semibold">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Payment Method */}
      <div>
        <h3 className="text-[20px] font-medium text-gray-900 mb-4">
          Payment Method
        </h3>
        <div className="space-y-3">
          {["cash", "paypal", "amazon"].map((method) => (
            <label
              key={method}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="radio"
                name="payment"
                value={method}
                checked={payment === method}
                onChange={() => setPayment(method)}
                className="w-4 h-4 accent-[#00B207]"
              />
              <span className="text-[14px] text-gray-700 font-normal capitalize">
                {method === "cash"
                  ? "Cash on Delivery"
                  : method === "paypal"
                  ? "Paypal"
                  : "Amazon Pay"}
              </span>
            </label>
          ))}
        </div>

        {/* Button */}
        <button className="w-full h-[51px] bg-[#00B207] text-white rounded-full mt-6 text-[16px] font-medium">
          Place Order
        </button>
      </div>
    </div>
   </div>
  );
};

export default Checkoutmain;
