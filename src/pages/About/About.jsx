import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import Navigation from "../../components/Navigation/Navigation"
import AboutMain from "../../components/AboutMain/AboutMain"
import ClientTestimonials from '../../components/ClientTestimonials/ClientTestimonials'
import CompanyLogo from '../../components/CompanyLogo/CompanyLogo'
const About = () => {
  return (
    <div>
      <Header hthemeb="white" htheme="dark"/>
      <Breadcrumbs items={["About"]} />
      <AboutMain/>
      <ClientTestimonials/>
      <CompanyLogo/>
      <Navigation/>
    </div>
  );
};

export default About;
