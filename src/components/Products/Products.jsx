


// راهنمایی : ببین اون افر 50 درصد قرمز منظور همون تگ ایمیج کنار عکس محصول رو میگم  و اون تگ دیلیت باید برای محصولاتی که افر نخوردن یا تخفیف نخوردن هیدن باشن 

// همشو خودت زدی یه کم اعتماد به نفس داشته باش  اینو دیگه خودت زدی صفر تا 100 
// به زیادی کد نگاه نکن به خاطر تکرار محصولاته 90 درصد کد تکراری هست 




import Titles from "../Titles/Titles";
import StarIcon from "../StarIcon/StarIcon";
import './Products.css'

const Products = () => {
  const products = [
    { src: '../../../public/images/ProductImage1.png', name: 'Green Apple', price: '$14.99', hid:"" },
    { src: '../../../public/images/ProductImage2.png', name: 'Fresh Indian Malta', price: '$20.00', hid:'hidden' },
    { src: '../../../public/images/ProductImage3.png', name: 'Chinese cabbage', price: '$12.00', hid:'hidden' },
    { src: '../../../public/images/ProductImage4.png', name: 'Green Lettuce', price: '$9.00', hid:'hidden' },
    { src: '../../../public/images/ProductImage5.png', name: 'Eggplant', price: '$34.00', hid:'hidden' },
    { src: '../../../public/images/ProductImage6.png', name: 'Big Potatoes', price: '$20.00', hid:'hidden' },
    { src: '../../../public/images/ProductImage7.png', name: 'Corn', price: '$20.00', hid:'hidden' },
    { src: '../../../public/images/ProductImage8.png', name: 'Fresh Cauliflower', price: '$12.00', hid:'hidden' },
    { src: '../../../public/images/ProductImage9.png', name: 'Green Capsicum', price: '$9.00', hid:'' },
    { src: '../../../public/images/ProductImage10.png', name: 'Green Chili', price: '$34.00', hid:'hidden' },
  ];

  
  return (
    <div>
      <Titles prop="Popular Products"/>

      <div className="grid py-4 grid-cols-5 w-full max-w-[1320px] mx-auto">
        {products.map((prod, index) => (
          <div key={index} className="productupcard cursor-pointer">
            <div className="productcard relative w-[264px] h-[327px] border bg-white border-gray-100">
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

              <img className={`p-[16px] absolute ${prod.hid}`} src="../../../public/images/Tag.png" alt="Tag" />
              <img className="productimage " src={prod.src} alt="Image" />

              <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
                <div>
                  <span className="productname text-gray-700 block">{prod.name}</span>
                  <div className="flex justify-between ">
                    <div className="mt-1.5">
                      <span className="me-0.5 text-gray-900 font-poppins font-medium">{prod.price}</span>
                      <del className={`${prod.hid} text-gray-400`}>$20.99</del>
                    </div>
                    <svg className="-mt-2.5 icobox" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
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
        ))}
      </div>
    </div>
  );
};


export default Products;
