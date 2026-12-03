import Bannar from '../../components/Bannar/Bannar'
import Categories from '../../components/Categories/Categories'
import Featured from '../../components/Featured/Featured'
import Header from '../../components/Header/Header'
import Products from '../../components/Products/Products'
import BannarMain from '../../components/BannarMain/BannarMain'
import HotDeals from '../../components/HotDeals/HotDeals'
import DiscountBannar from '../../components/DiscountBannar/DiscountBannar'
import FeaturedProducts from '../../components/FeaturedProducts/FeaturedProducts'
import LatestNews from '../../components/LatestNews/LatestNews'
import ClientTestimonials from '../../components/ClientTestimonials/ClientTestimonials'
import CompanyLogo from '../../components/CompanyLogo/CompanyLogo'
import FollowInstagram from '../../components/FollowInstagram/FollowInstagram'
import Navigation from '../../components/Navigation/Navigation'

const Home = () => {
  
  return (
    <div>
    <Header htheme="white" hthemeb="dark"/>
    <Bannar/>
    <Featured/>
    <Categories/>
    <Products/>
    <BannarMain/>
    <HotDeals/>
    <DiscountBannar/>
    <FeaturedProducts/>
    <LatestNews/>
    <ClientTestimonials/>
    <CompanyLogo/>
    <FollowInstagram/>
    <Navigation/>

    </div>
  );
};

export default Home;