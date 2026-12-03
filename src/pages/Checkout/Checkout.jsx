import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import Navigation from "../../components/Navigation/Navigation"
import Checkoutmain from "../../components/Checkoutmain/Checkoutmain"

const Checkout = () => {
  return (
    <div>
    <Header hthemeb="white" htheme="dark"/>
    <Breadcrumbs items={["Shopping cart","Checkout"]} />
    <Checkoutmain products={[
  { name: "Green Capsicum", qty: 5, price: 14, image: "../../../public/images/Checkout1.png" },
  { name: "Red Capsicum", qty: 1, price: 14, image: "../../../public/images/Checkout2.png" },
]}/>
    <Navigation/>
    </div>
  );
};

export default Checkout;
