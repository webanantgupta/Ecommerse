import { BrowserRouter,Routes,Route } from "react-router-dom";
import Home from "../Pages/Home";
import Header from "../common/Header";
import Footer from "../common/Footer";
import Cart from "../Pages/Cart";
import ViewDetailes from "../Pages/ViewDetailes";
import Error from "../Pages/Error";


const AppRoute = () =>{
    return <div>
<BrowserRouter>
<Header/>
<Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/cart" element={<Cart/>}/>
    <Route path="/view" element={<ViewDetailes/>}/>
    <Route path="/*" element={<Error/>}/>
</Routes>
<Footer/>
</BrowserRouter>
    </div>
}

export default AppRoute;