import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import './Navigation.css';

const Navigation = () => {
  const { t } = useTranslation();
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.length;

  // آیتم‌های منوی موبایل – magenta به blog تغییر کرد
  const menuItems = [
    {
      path: '/',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      label: t('home') || 'خانه',
    },
    {
      path: '/categories',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
      label: t('categories') || 'دسته‌بندی',
    },
    {
      path: '/shopping-cart',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
        </svg>
      ),
      label: t('shoppingCart') || 'سبد خرید',
      badge: cartCount > 0 ? cartCount : null,
    },
    {
      path: '/blog-list',                  // ← تغییر مسیر
      icon: (
        // آیکون جدید برای وبلاگ (قلم و نوشته)
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      ),
      label: t('blog') || 'وبلاگ',   // ← برچسب جدید
    },
    {
      path: '/profile',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
      label: t('profile') || 'دیجی‌کالای من',
    },
  ];

  return (
    <>
      {/* ========== دسکتاپ (فوتر کامل) – ریسپانسیو ========== */}
      <div className="hidden md:block">
        <div className="bg-[#F7F7F7]">
          {/* نوار نیوزلتر */}
          <div className="w-full max-w-[1320px] mx-auto flex flex-row flex-nowrap justify-between items-start gap-4 px-4 py-10 lg:py-[40px]">
            {/* ستون متن */}
            <div className="flex-shrink min-w-0 max-w-[448px] max-[999px]:w-[45%] max-[999px]:max-w-none">
              <h3 className="font-semibold text-[24px] text-gray-900">Subcribe our Newsletter</h3>
              <p className="font-normal text-[14px] text-gray-400 mt-1">
                Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna.
              </p>
            </div>

            {/* Wrapper */}
            <div className="min-[1000px]:contents flex flex-col gap-4 flex-1 max-[999px]:w-[55%]">
              {/* اینپوت ایمیل + دکمه */}
              <div className="min-w-0 max-w-[550px] w-full relative max-[999px]:max-w-none">
                <div className="bg-white rounded-full h-[52px] flex items-center justify-start">
                  <input
                    className="ms-6 outline-none w-full h-[24px] text-base font-normal text-gray-500"
                    type="text"
                    placeholder="Your email address"
                  />
                </div>
                <div className="bg-[#00B207] absolute right-0 top-0 rounded-full w-[162px] h-[52px] flex items-center justify-center">
                  <button className="text-white w-[82px] h-[20px]">Subscribe</button>
                </div>
              </div>

              {/* آیکون‌های شبکه‌های اجتماعی – زیر ۹۵۰ پیکسل حذف می‌شوند */}
              <div className="flex items-center justify-center gap-2 flex-shrink-0 max-[999px]:justify-start max-[950px]:hidden">
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="socialIcon">
                  <svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_53_1062)">
                      <path d="M22.9981 14.4888H24.6414V11.6268C24.3579 11.5878 23.3829 11.5 22.2474 11.5C19.8781 11.5 18.2551 12.9903 18.2551 15.7293V18.25H15.6406V21.4495H18.2551V29.5H21.4606V21.4503H23.9694L24.3676 18.2508H21.4599V16.0465C21.4606 15.1218 21.7096 14.4888 22.9981 14.4888Z" fill="#4D4D4D"/>
                    </g>
                    <defs><clipPath id="clip0_53_1062"><rect width="18" height="18" fill="white" transform="translate(11 11.5)"/></clipPath></defs>
                  </svg>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="socialIcon">
                  <svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M29 14.9189C28.3306 15.2125 27.6174 15.4071 26.8737 15.5016C27.6388 15.0449 28.2226 14.3271 28.4971 13.462C27.7839 13.8873 26.9964 14.1876 26.1571 14.3553C25.4799 13.6341 24.5146 13.1875 23.4616 13.1875C21.4186 13.1875 19.7739 14.8458 19.7739 16.8786C19.7739 17.1711 19.7986 17.4524 19.8594 17.7201C16.7915 17.5705 14.0769 16.1001 12.2533 13.8603C11.9349 14.4126 11.7481 15.0449 11.7481 15.7255C11.7481 17.0035 12.4062 18.1364 13.3872 18.7923C12.7944 18.781 12.2127 18.6089 11.72 18.3378C11.72 18.349 11.72 18.3636 11.72 18.3783C11.72 20.1715 12.9991 21.661 14.6765 22.0041C14.3761 22.0863 14.0487 22.1256 13.709 22.1256C13.4727 22.1256 13.2342 22.1121 13.0104 22.0626C13.4885 23.524 14.8453 24.5984 16.4585 24.6333C15.203 25.6154 13.6089 26.2071 11.8831 26.2071C11.5805 26.2071 11.2902 26.1936 11 26.1565C12.6346 27.2106 14.5719 27.8125 16.661 27.8125C23.4515 27.8125 27.164 22.1875 27.164 17.3118C27.164 17.1486 27.1584 16.9911 27.1505 16.8348C27.8829 16.315 28.4982 15.6659 29 14.9189Z" fill="#4D4D4D"/>
                  </svg>
                </a>
                <a href="" target="_blank" rel="noopener noreferrer" className="socialIcon">
                  <svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_53_1061)">
                      <path d="M20.2445 11.5C15.3111 11.5 12.6875 14.6614 12.6875 18.1086C12.6875 19.7073 13.5808 21.7008 15.0107 22.3331C15.2279 22.431 15.346 22.3894 15.3944 22.188C15.4371 22.035 15.625 21.2981 15.7161 20.9504C15.7443 20.8391 15.7296 20.7423 15.6396 20.6377C15.1649 20.0887 14.788 19.0885 14.788 18.1502C14.788 15.746 16.6994 13.4115 19.952 13.4115C22.7646 13.4115 24.7323 15.2386 24.7323 17.8521C24.7323 20.8053 23.1696 22.8484 21.1389 22.8484C20.015 22.8484 19.1779 21.9664 19.4434 20.8751C19.7641 19.5756 20.393 18.1783 20.393 17.2411C20.393 16.4007 19.9182 15.7055 18.9484 15.7055C17.8042 15.7055 16.8761 16.8384 16.8761 18.3594C16.8761 19.3259 17.2181 19.9784 17.2181 19.9784C17.2181 19.9784 16.0863 24.5506 15.8759 25.4045C15.5204 26.8502 15.9243 29.1914 15.9591 29.3928C15.9805 29.5042 16.1054 29.5391 16.1752 29.4479C16.2865 29.3017 17.6546 27.3497 18.0382 25.9389C18.1777 25.4248 18.7504 23.34 18.7504 23.34C19.1273 24.0207 20.2152 24.5911 21.374 24.5911C24.8212 24.5911 27.312 21.5613 27.312 17.8014C27.2997 14.1968 24.2148 11.5 20.2445 11.5Z" fill="#4D4D4D"/>
                    </g>
                    <defs><clipPath id="clip0_53_1061"><rect width="18" height="18" fill="white" transform="translate(11 11.5)"/></clipPath></defs>
                  </svg>
                </a>
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="socialIcon">
                  <svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_53_1060)">
                      <path d="M28.982 16.7921C28.9398 15.8357 28.7852 15.1781 28.5636 14.6084C28.335 14.0036 27.9834 13.4621 27.5227 13.012C27.0726 12.5549 26.5276 12.1997 25.9298 11.9747C25.3568 11.7532 24.7027 11.5985 23.7463 11.5563C22.7827 11.5106 22.4768 11.5 20.033 11.5C17.5892 11.5 17.2833 11.5106 16.3233 11.5528C15.3669 11.5949 14.7094 11.7497 14.1397 11.9711C13.5348 12.1997 12.9934 12.5513 12.5433 13.012C12.0861 13.4621 11.7311 14.0072 11.506 14.6049C11.2844 15.1781 11.1297 15.8321 11.0876 16.7885C11.0418 17.752 11.0312 18.0579 11.0312 20.5018C11.0312 22.9456 11.0418 23.2515 11.084 24.2115C11.1262 25.1679 11.281 25.8254 11.5025 26.3952C11.7311 26.9999 12.0861 27.5414 12.5433 27.9915C12.9934 28.4486 13.5384 28.8038 14.1362 29.0288C14.7094 29.2504 15.3633 29.405 16.3199 29.4472C17.2797 29.4895 17.5857 29.5 20.0296 29.5C22.4734 29.5 22.7793 29.4895 23.7393 29.4472C24.6957 29.405 25.3532 29.2504 25.9228 29.0288C27.1325 28.5611 28.0889 27.6047 28.5566 26.3952C28.778 25.822 28.9328 25.1679 28.975 24.2115C29.0172 23.2515 29.0277 22.9456 29.0277 20.5018C29.0277 18.0579 29.0242 17.752 28.982 16.7921ZM27.3611 24.1412C27.3223 25.0202 27.1747 25.4949 27.0516 25.8114C26.7491 26.5956 26.1268 27.2179 25.3426 27.5204C25.0261 27.6435 24.548 27.7911 23.6724 27.8297C22.723 27.872 22.4382 27.8825 20.0366 27.8825C17.6349 27.8825 17.3466 27.872 16.4006 27.8297C15.5215 27.7911 15.0468 27.6435 14.7304 27.5204C14.3401 27.3762 13.9849 27.1476 13.6966 26.8487C13.3978 26.5568 13.1692 26.2052 13.025 25.815C12.9019 25.4985 12.7542 25.0202 12.7156 24.1447C12.6733 23.1953 12.6629 22.9104 12.6629 20.5088C12.6629 18.1071 12.6733 17.8188 12.7156 16.873C12.7542 15.9939 12.9019 15.5192 13.025 15.2027C13.1692 14.8124 13.3978 14.4573 13.7002 14.1688C13.992 13.87 14.3436 13.6414 14.7339 13.4973C15.0504 13.3742 15.5287 13.2266 16.4042 13.1878C17.3536 13.1457 17.6385 13.1351 20.04 13.1351C22.4452 13.1351 22.73 13.1457 23.6759 13.1878C24.555 13.2266 25.0297 13.3742 25.3462 13.4973C25.7364 13.6414 26.0916 13.87 26.3799 14.1688C26.6788 14.4607 26.9074 14.8124 27.0516 15.2027C27.1747 15.5192 27.3223 15.9973 27.3611 16.873C27.4032 17.8224 27.4138 18.1071 27.4138 20.5088C27.4138 22.9104 27.4032 23.1918 27.3611 24.1412Z" fill="#4D4D4D"/>
                      <path d="M20.0331 15.8778C17.4804 15.8778 15.4092 17.9489 15.4092 20.5017C15.4092 23.0546 17.4804 25.1257 20.0331 25.1257C22.586 25.1257 24.6571 23.0546 24.6571 20.5017C24.6571 17.9489 22.586 15.8778 20.0331 15.8778ZM20.0331 23.5012C18.377 23.5012 17.0337 22.158 17.0337 20.5017C17.0337 18.8455 18.377 17.5023 20.0331 17.5023C21.6894 17.5023 23.0326 18.8455 23.0326 20.5017C23.0326 22.158 21.6894 23.5012 20.0331 23.5012Z" fill="#4D4D4D"/>
                      <path d="M25.9199 15.695C25.9199 16.2911 25.4365 16.7745 24.8402 16.7745C24.2441 16.7745 23.7607 16.2911 23.7607 15.695C23.7607 15.0987 24.2441 14.6155 24.8402 14.6155C25.4365 14.6155 25.9199 15.0987 25.9199 15.695Z" fill="#4D4D4D"/>
                    </g>
                    <defs><clipPath id="clip0_53_1060"><rect width="18" height="18" fill="white" transform="translate(11 11.5)"/></clipPath></defs>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* بخش اصلی فوتر (لوگو + لینک‌ها) */}
          <div className="bg-gray-900 py-10 lg:py-[60px]">
            <div className="w-full max-w-[1320px] mx-auto px-4 flex flex-wrap items-start gap-8">
              {/* لوگو و توضیحات */}
              <div className="w-full lg:w-auto lg:max-w-[336px]">
                <Link to="/"><img src="../../../public/images/Logo2.png" alt="Logo2" /></Link>
                <p className="mt-4 text-sm font-normal text-gray-500 max-w-[336px]">
                  Morbi cursus porttitor enim lobortis molestie. Duis gravida turpis dui, eget bibendum magna congue nec.
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-white text-sm font-normal">
                  <button className="navborder pb-1">(219) 555-0114</button>
                  <span className="text-gray-400">or</span>
                  <button className="navborder pb-1">Proxy@gmail.com</button>
                </div>
              </div>

              {/* ستون‌های لینک */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-17 lg:ms-45 flex-1">
                {/* My Account */}
                <div>
                  <h3 className="navFooterTitle">My Account</h3>
                  <ul className="navFooterLinks">
                    <li><Link to="/user-dashboard" className="navFooterLink">My Account</Link></li>
                    <li><Link to="/order-history" className="navFooterLink">Order History</Link></li>
                    <li><Link to="/shopping-cart" className="navFooterLink">Shopping Cart</Link></li>
                    <li><Link to="/Wishlist" className="navFooterLink">Wishlist</Link></li>
                  </ul>
                </div>
                {/* Helps */}
                <div>
                  <h3 className="navFooterTitle">Helps</h3>
                  <ul className="navFooterLinks">
                    <li><Link to="/contact" className="navFooterLink">Contact</Link></li>
                    <li><Link to="/faqs" className="navFooterLink">Faqs</Link></li>
                    <li><Link to="" className="navFooterLink">Terms & Condition</Link></li>
                    <li><Link to="" className="navFooterLink">Privacy Policy</Link></li>
                  </ul>
                </div>
                {/* Proxy */}
                <div>
                  <h3 className="navFooterTitle">Proxy</h3>
                  <ul className="navFooterLinks">
                    <li><Link to="/about" className="navFooterLink">About</Link></li>
                    <li><Link to="/shop" className="navFooterLink">Shop</Link></li>
                    <li><Link to="/shop" className="navFooterLink">Product</Link></li>
                    <li><Link to="" className="navFooterLink">Track Order</Link></li>
                  </ul>
                </div>
                {/* Categories */}
                <div>
                  <h3 className="navFooterTitle">Categories</h3>
                  <ul className="navFooterLinks">
                    <li><Link to="/shop/Fruit & Vegetables" className="navFooterLink">Fruit & Vegetables</Link></li>
                    <li><Link to="/shop/Meat & Fish" className="navFooterLink">Meat & Fish</Link></li>
                    <li><Link to="/shop/Bread & Bakery" className="navFooterLink">Bread & Bakery</Link></li>
                    <li><Link to="/shop/Beauty & Health" className="navFooterLink">Beauty & Health</Link></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* کپی‌رایت */}
          <div className="bg-gray-900">
            <div className="w-full max-w-[1320px] mx-auto px-4 py-6 lg:py-[30px] flex flex-wrap items-center justify-between border-t border-gray-800 gap-4">
              <p className="text-sm text-gray-500 font-normal">Ecobazar eCommerce © 2021. All Rights Reserved</p>
              <img src="../../../public/images/Frame142.png" alt="Frame142" className="max-w-full h-auto" />
            </div>
          </div>
        </div>
      </div>

      {/* ========== موبایل (نوار پایین ثابت) ========== */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 shadow-lg">
        <div className="flex justify-around items-center h-16 px-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="flex flex-col items-center text-gray-600 hover:text-blue-600 transition-colors relative"
            >
              {item.icon}
              {item.badge && (
                <span className="absolute -top-1 -right-2 bg-green-700 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                  {item.badge}
                </span>
              )}
              <span className="text-[10px] mt-1">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navigation;