import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import Navigation from "../../components/Navigation/Navigation"
import CreateAccountMain from "../../components/CreateAccountMain/CreateAccountMain"

const CreateAccount = () => {
  return (
    <div>
      <Header hthemeb="white" htheme="dark"/>
      <Breadcrumbs items={["Account","Create Account"]} />
      <CreateAccountMain/>
      <Navigation/>
    </div>
  );
};

export default CreateAccount;
