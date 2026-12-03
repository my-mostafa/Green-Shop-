import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import Navigation from "../../components/Navigation/Navigation"
import ForgetPasswordmain from "../../components/ForgetPasswordmain/ForgetPasswordmain"

const CreateAccount = () => {
  return (
    <div>
      <Header hthemeb="white" htheme="dark"/>
      <Breadcrumbs items={["Account","Forget Password"]} />
      <ForgetPasswordmain/>
      <Navigation/>
    </div>
  );
};

export default CreateAccount;
