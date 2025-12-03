import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import SignInForm from "../../components/SignInForm/SignInForm"
import Navigation from "../../components/Navigation/Navigation"

const SignIn = () => {
  return (
    <div>
      <Header hthemeb="white" htheme="dark"/>
      <Breadcrumbs items={["Account","Login"]} />
      <SignInForm/>
      <Navigation/>
    </div>
  );
};

export default SignIn;
