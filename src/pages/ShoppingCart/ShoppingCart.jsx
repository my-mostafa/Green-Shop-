import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import Navigation from "../../components/Navigation/Navigation"
import MyShoppingCart from "../../components/MyShoppingCart/MyShoppingCart"

const ShoppingCart = () => {
    return (
      <div>
    <Header hthemeb="white" htheme="dark"/>
    <Breadcrumbs items={["Shopping cart"]} />
    <MyShoppingCart/>
    <Navigation/>
      </div>
    );
  };
  
  export default ShoppingCart;
  