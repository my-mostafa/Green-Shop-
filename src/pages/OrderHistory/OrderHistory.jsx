import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import Navigation from "../../components/Navigation/Navigation"
import OrderHistorymain from "../../components/OrderHistorymain/OrderHistorymain"

const OrderHistory = () => {
  return (
    <div>
      <Header hthemeb="white" htheme="dark"/>
      <Breadcrumbs items={["Account", "Order History"]} />
      <OrderHistorymain/>
      <Navigation/>
    </div>
  );
};

export default OrderHistory;
