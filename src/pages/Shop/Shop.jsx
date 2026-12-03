import Header from '../../components/Header/Header'
import Breadcumb from '../../components/Breadcumb/Breadcumb'
import DiscountBannarShop from '../../components/DiscountBannarShop/DiscountBannarShop'
import ProductsShop from '../../components/ProductsShop/ProductsShop';
import Navigation from '../../components/Navigation/Navigation';
import EcobazarAccordionMobile from '../../components/EcobazarAccordionMobile/EcobazarAccordionMobile';


const Shop = () => {
    return (
      <div>
      <Header/>
      <Breadcumb/>
      <DiscountBannarShop/>
      <ProductsShop/>
      <div className="block md:hidden">
        <EcobazarAccordionMobile />
      </div>
      <Navigation/>

      </div>
  );
};

export default Shop;