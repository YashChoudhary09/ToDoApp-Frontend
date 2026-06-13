import{BrowserRouter,Routes,Route, Link} from "react-router-dom";
import FrontPage from "./FrontPage.jsx";
import "./index.css";

function App(){
   return(
    <>
  
    <BrowserRouter>
        <FrontPage/>
         <Link ></Link>
    </BrowserRouter>
    </>
   
   )
}


export default App;