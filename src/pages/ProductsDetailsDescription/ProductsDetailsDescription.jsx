import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import Navigation from "../../components/Navigation/Navigation"
import ProductQuicknomodal from "../../components/ProductQuicknomodal/ProductQuicknomodal";
import ProductsDescriptionplasvideo from "../../components/ProductsDescriptionplasvideo/ProductsDescriptionplasvideo";
const ProductsDetailsDescription = () => {
    return (
      <div>
        <Header hthemeb="white" htheme="dark"/>
        <Breadcrumbs items={["Categories", "Vegetables" , "Chinese Cabbage"]} />
        <ProductQuicknomodal/>
        <ProductsDescriptionplasvideo/>
        <Navigation/>

      </div>
    );
  };
  
  export default ProductsDetailsDescription;
  