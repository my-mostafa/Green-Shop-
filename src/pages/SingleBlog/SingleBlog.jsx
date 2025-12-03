import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import Navigation from "../../components/Navigation/Navigation"
import SingleBlogMain from "../../components/SingleBlogMain/SingleBlogMain"
const SingleBlog = () => {
  return (<div>

    <Header hthemeb="white" htheme="dark"/>
    <Breadcrumbs items={["Blog","Single Blog"]} />
    <SingleBlogMain/>
    <Navigation/>
    
  </div>);
};

export default SingleBlog;
