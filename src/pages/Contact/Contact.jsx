import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import Navigation from "../../components/Navigation/Navigation"
import ContactMain from "../../components/ContactMain/ContactMain"

const Contact = () => {
  return (
    <div>
      <Header hthemeb="white" htheme="dark"/>
      <Breadcrumbs items={["Contact"]} />
      
      <ContactMain/>
      
      <Navigation/>
    </div>
  );
};

export default Contact;
