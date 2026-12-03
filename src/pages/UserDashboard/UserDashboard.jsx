import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import Navigation from "../../components/Navigation/Navigation"
import UserDashboardMain from "../../components/UserDashboardMain/UserDashboardMain"

const UserDashboard = () => {
  return (
    <div>
      <Header hthemeb="white" htheme="dark"/>
      <Breadcrumbs items={["Account", "Dashboard"]} />

      <UserDashboardMain/>
      <Navigation/>
    </div>
  );
};

export default UserDashboard;
