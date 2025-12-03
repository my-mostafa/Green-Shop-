import { Routes, Route } from "react-router-dom";
import "./App.css";

import About from "./pages/About/About";
import ForgetPassword from "./pages/ForgetPassword/ForgetPassword";
import CreateAccount from "./pages/CreateAccount/CreateAccount";
import OrderHistory from "./pages/OrderHistory/OrderHistory";
import FAQs from "./pages/FAQs/FAQs";
import Settings from "./pages/Settings/Settings";
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import OrderDetails from "./pages/OrderDetails/OrderDetails";
import UserDashboard from "./pages/UserDashboard/UserDashboard";
import SignIn from "./pages/SignIn/SignIn";
import Contact from "./pages/Contact/Contact";
import SingleBlog from "./pages/SingleBlog/SingleBlog";
import BlogList from "./pages/BlogList/BlogList";
import Checkout from "./pages/Checkout/Checkout";
import ShoppingCart from "./pages/ShoppingCart/ShoppingCart";
import Home from "./pages/Home/Home";
import Shop from "./pages/Shop/Shop";
import Wishlist from "./pages/Wishlist/Wishlist";
import T from "./pages/T/T";
import ProductsDetailsDescription from "./pages/ProductsDetailsDescription/ProductsDetailsDescription";
import { Scroll } from "./components/Scroll/Scroll";

function App() {
  return (<>
      <Scroll/>
    <Routes>
      <Route path="/t" element={<T />} />
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/Wishlist" element={<Wishlist />} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/shop/:category" element={<Shop />} />
      <Route path="/create-account" element={<CreateAccount />} />
      <Route path="/blog-list" element={<BlogList />} />
      <Route path="/shopping-cart" element={<ShoppingCart />} />

      <Route path="/order-history" element={<OrderHistory />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/user-dashboard" element={<UserDashboard />} />
      <Route path="/forget-password" element={<ForgetPassword />} />
      <Route path="/order-details" element={<OrderDetails />} />

      <Route path="/faqs" element={<FAQs />} />
      <Route path="/single-blog" element={<SingleBlog />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route
        path="/product-details"
        element={<ProductsDetailsDescription />}
      />
      <Route path="*" element={<ErrorPage />} />
    </Routes>
    </> );
}

export default App;
