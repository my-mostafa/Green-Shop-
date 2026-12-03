import "./ShopNowButton.css"
const ShopNowButton = ({ onClick, className = "ShopNowButtondiv cursor-pointer rounded-3xl mt-[15px] font-poppins font-semibold"}) => {
  return (
    <div  className={className}>
      <button className="cursor-pointer"
      onClick={onClick}
    >
      Shop Now
      <svg className="mt-1 cursor-pointer" width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 7.50049H1" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.95001 1.47559L16 7.49959L9.95001 13.5246" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

    </button>
    </div>
  );
};

export default ShopNowButton;