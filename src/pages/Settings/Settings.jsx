import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import Settingmain from "../../components/Settingmain/Settingmain"
import Navigation from "../../components/Navigation/Navigation"

const Settings = () => {
  return (
    <div>
      <Header hthemeb="white" htheme="dark"/>
      <Breadcrumbs items={["Account","Settings"]} />
      <Settingmain/>
      <Navigation/>
    </div>
  );
};

export default Settings;


