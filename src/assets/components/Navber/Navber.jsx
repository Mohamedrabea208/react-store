import { Link } from "react-router-dom";

export default function Navber() {
  return (
    <div className="">
      <nav className="navbar navbar-expand-lg  shadow-sm py-3 text-wight d-flex justify-content-between">
  <div className="container-fluid px-4 ">
    <Link className="navbar-brand " to="#">gem</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse " id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0 g-2 ">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="Home">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="Aboutus">About Us</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="Choose">Choose</Link>
        </li>        
        <li className="nav-item">
          <Link className="nav-link" to="Just">Just Us</Link>
        </li>        
        <li className="nav-item">
          <Link className="nav-link" to="Ourus">Our Us</Link>
        </li>        
        <li className="nav-item">
          <Link className="nav-link" to="Ready">Ready</Link>
        </li>        
        <li className="nav-item">
          <Link className="nav-link" to="Contact us">Contact Us</Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
    </div>
  )
}

