import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import Navigation from "../../components/Navigation/Navigation"
import ProductQuicknomodal from "../../components/ProductQuicknomodal/ProductQuicknomodal";
import ProductsDescriptionplasvideo from "../../components/ProductsDescriptionplasvideo/ProductsDescriptionplasvideo";
import { useParams } from 'react-router-dom';
import {Datadetail} from '../../Datadetail'

const ProductsDetailsDescription = () => {
  const { idp } = useParams();
  console.log(idp);
  
    return (
      <div>
        <Header hthemeb="white" htheme="dark"/>
        <Breadcrumbs items={["Categories", "Vegetables" , "Chinese Cabbage"]} />
        <ProductQuicknomodal pro={Datadetail[idp]}/>
        <ProductsDescriptionplasvideo/>
        <Navigation/>

      </div>
    );
  };
  
  export default ProductsDetailsDescription;
  