import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import WishlistMain from "../../components/WishlistMain/WishlistMain"
import Navigation from "../../components/Navigation/Navigation"

const Wishlist = () => {
  return (<>
    <div>
    <Header hthemeb="white" htheme="dark"/>
    <Breadcrumbs items={["Wishlist"]} />
    <WishlistMain/>


    <Navigation/>


    
    </div>
         </>);
};

export default Wishlist;
