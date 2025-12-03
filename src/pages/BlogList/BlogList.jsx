import Header from "../../components/Header/Header"
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs"
import Navigation from "../../components/Navigation/Navigation"
import BlogMain from "../../components/BlogMain/BlogMain"

const BlogList = () => {
  return (<div>
    
    <Header hthemeb="white" htheme="dark"/>
    <Breadcrumbs items={["Blog"]} />
    <BlogMain/>
    <Navigation/>




    
  </div>);
};

export default BlogList;
