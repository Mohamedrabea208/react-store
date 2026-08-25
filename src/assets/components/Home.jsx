import Navber from "./Navber/Navber";
import Transform from "./Transform/Transform";
import Choose from "./Choose/Choose";
import Just from "./Just Us/Just";
import Ourus from "./Our Us/Ourus";
import Ready from "./Ready/Ready";
import Footer from "./Footer/Footer";
import Aboutus from "./AboutUs/AboutUs"

export default function Home() {
  return (
    <div>
      <Transform/>
      <Aboutus/>
      <Choose/>
      <Just/>
      <Ourus/>
      <Ready/>
    </div>
  )
}
