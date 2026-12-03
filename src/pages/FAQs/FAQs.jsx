import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import FAQsmain from "../../components/FAQsmain/FAQsmain"
import Navigation from "../../components/Navigation/Navigation"

const FAQs = () => {
  return (
    <div>
      <Header hthemeb="white" htheme="dark"/>
      <Breadcrumbs items={["Faqs"]} />
      <FAQsmain/>
      <Navigation/>
    </div>
  );
};

export default FAQs;
