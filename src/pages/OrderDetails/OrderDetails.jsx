import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import OrderDetailsmain from "../../components/OrderDetailsmain/OrderDetailsmain"
import Navigation from "../../components/Navigation/Navigation"

const OrderDetails = () => {
  return (
    <div>
      <Header hthemeb="white" htheme="dark"/>
      <Breadcrumbs items={["Account","Order  History","Order Detail"]} />
      <OrderDetailsmain/>
      <Navigation/>
    </div>
  );
};

export default OrderDetails;
