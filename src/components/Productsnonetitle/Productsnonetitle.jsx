

// راهنمایی : ببین اون افر 50 درصد قرمز منظور همون تگ ایمیج کنار عکس محصول رو میگم  و اون تگ دیلیت باید برای محصولاتی که افر نخوردن یا تخفیف نخوردن هیدن باشن 

// همشو خودت زدی یه کم اعتماد به نفس داشته باش  اینو دیگه خودت زدی صفر تا 100 
// به زیادی کد نگاه نکن به خاطر تکرار محصولاته 90 درصد کد تکراری هست 
// هیچ موقع نگو نمیشه کم کم میبینی بهترین سایت رو زدی رازش همین کم کم چیدنه 




import StarIcon from "../StarIcon/StarIcon";
import './Productsnonetitle.css'

const Productsnonetitle = () => {
  const productsData = [
    {
      name: "Red Chili",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage1.png",  
      tagClass: "p-[16px] absolute ",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: false,
      hideOldPrice: false,
      blackTag: false,
    },
    {
      name: "Big Potatos",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage2.png",  
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      name: "Chanise Cabbage",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage3.png",  
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      name: "Ladies Finger",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage4.png",  
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      name: "Red Tomato",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage5.png",  
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      name: "Eggplant",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage6.png",  
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      name: "Fresh Cauliflower",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage7.png",  
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      name: "Green Apple",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage8.png",  
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      name: "Fresh Mango",
      tag: "../../../public/images/Tagblack.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage9.png",  
      tagClass: "p-[16px] absolute ",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: false,
      hideOldPrice: false,
      blackTag: true,
    },
    {
      name: "Green Capsicum",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage10.png",  
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      name: "Green Chili",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage11.png",  
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      name: "Green Cucumber",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage12.png",  
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      name: "Green Littuce",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage13.png",  
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      name: "Green Littuce2",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage3.png",  
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      name: "Ladies Finger",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage14.png",  
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      name: "Green Capsicum",
      tag: "../../../public/images/Tag.png",
      srcoriginal:"../../../public/images/Productsnonetitleimage15.png",  
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
  ];
  

  return (
    <div>
      <div className="grid py-4 grid-cols-4  w-full max-w-[1320px] mx-auto">
        {productsData.map((item, index) => (
          <div className="productupcard" key={index}>
            <div className="productcard relative  rounded-[8px] m-3  border bg-white border-gray-100">
              <div className="customiconwrapper">
                <div className="customicon">
                  {/* ❤️ SVG اول */}
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g filter="url(#filter0_d_2214_13084)">
                      <circle
                        cx="24"
                        cy="20"
                        r="19.5"
                        fill="white"
                        stroke="#F2F2F2"
                      />
                      <path
                        d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z"
                        stroke="#1A1A1A"
                        strokeWidth="1.5"
                      />
                    </g>
                    <defs>
                      <filter
                        id="filter0_d_2214_13084"
                        x="0"
                        y="0"
                        width="48"
                        height="48"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                      >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix
                          in="SourceAlpha"
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                          result="hardAlpha"
                        />
                        <feOffset dy="4" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                        />
                        <feBlend
                          mode="normal"
                          in2="BackgroundImageFix"
                          result="effect1_dropShadow_2214_13084"
                        />
                        <feBlend
                          mode="normal"
                          in="SourceGraphic"
                          in2="effect1_dropShadow_2214_13084"
                          result="shape"
                        />
                      </filter>
                    </defs>
                  </svg>
                </div>
                <div className="customicon">
                  {/* 👁 SVG دوم */}
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="20"
                      cy="20"
                      r="19.5"
                      fill="white"
                      stroke="#F2F2F2"
                    />
                    <path
                      d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z"
                      stroke="#1A1A1A"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z"
                      stroke="#1A1A1A"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* 🏷 تصویر Tag */}
              <img
                className={item.tagClass}
                src={item.tag}
                alt={item.blackTag ? "Tagblack" : "Tag"}
              />
              <img
                className="productimage "
                src={item.srcoriginal}
                alt="ImagepaparShop"
              />

              {/* 💰 بخش قیمت و نام */}
              <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
                <div>
                  <span className="productname text-gray-700 block">
                    Green Apple
                  </span>
                  <div className="flex justify-between ">
                    <div className="mt-1.5">
                      <span className=" me-0.5 text-gray-900 font-poppins font-medium">
                        {item.price}
                      </span>
                      <del
                        className={
                          item.hideOldPrice
                            ? " text-gray-400 hidden"
                            : " text-gray-400"
                        }
                      >
                        {item.oldPrice}
                      </del>
                    </div>
                    <svg
                      className="-mt-2.5 me-1 icobox"
                      width="40"
                      height="41"
                      viewBox="0 0 40 41"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        className="bgcolorico"
                        cx="20"
                        cy="20.5"
                        r="20"
                        fill="#F2F2F2"
                      />
                      <path
                        d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333"
                        stroke="#1A1A1A"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <StarIcon rating={4} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


export default Productsnonetitle;
