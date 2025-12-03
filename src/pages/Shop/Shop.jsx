import Header from '../../components/Header/Header'
import Breadcumb from '../../components/Breadcumb/Breadcumb'
import DiscountBannarShop from '../../components/DiscountBannarShop/DiscountBannarShop'
import ProductsShop from '../../components/ProductsShop/ProductsShop';
import Navigation from '../../components/Navigation/Navigation';


const Shop = () => {
    return (
      <div>
      <Header/>
      <Breadcumb/>
      <DiscountBannarShop/>
      <ProductsShop/>
      <Navigation/>

      </div>
  );
};

export default Shop;