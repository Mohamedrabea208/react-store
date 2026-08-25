import {  RouterProvider ,createBrowserRouter } from "react-router-dom";
import Home from "./assets/components/Home";
import Transform from "./assets/components/Transform/Transform";
import Choose from "./assets/components/Choose/Choose";
import Just from "./assets/components/Just Us/Just";
import Ourus from "./assets/components/Our Us/Ourus";
import Ready from "./assets/components/Ready/Ready";
import Layout from "./assets/components/Layout/Layout";
import AboutUs from "./assets/components/AboutUs/AboutUs";
let router = createBrowserRouter([
  {path:"" , element:<Layout/> ,
    children:[
    {path:"Home" , element:<Home/>},
    {path: "Contact us" , element:<Transform/>},
    {path: "Choose" , element:<Choose/>},
    {path:"Just" , element:<Just/>},
    {path:"Ourus" , element:<Ourus/>},
    {path:"Ready", element:<Ready/>},
    {path:"AboutUs", element:<AboutUs/>},
  ]}
])
export default function App() {
  return (
    <div>

      <RouterProvider router={router}/>

  </div>
  )
}
