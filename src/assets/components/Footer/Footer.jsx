
export default function Footer() {
  return (
    <div className="footer text-center bg-dark">
      <div className="container">
      <div className="row pt-5 kor">
        <div className="col-md-4">
          <h2 className="text-white fw-bold ">FitCore</h2>
          <p className="lok">Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi corrupti amet magni distinctio facilis harum eius odio tenetur accusantium minus asperiores nam aliquam, sint nostrum quidem labore deserunt laborum perspiciatis.</p>
          <div className="link">
            <a className="link1 p-3" href="#">Facebook</a>
            <a className="link2 p-3" href="#">Instagtam</a>
            <a className="link3 p-3" href="#">twiter</a>
          </div>
        </div>
        <div className="col-md-4">
          <h2 className="text-white fw-bold">Quick Links</h2>
          <p className="lok mot">Home</p>
          <p className="lok mot">Why Choose Us</p>
          <p className="lok mot">Reviews</p>
          <p className="lok mot">Membership Form</p>
        </div>
        <div className="col-md-4">
          <h2 className="text-white fw-bold">Contact info</h2>
          <h4 className="text-white fw-bold">Addresse</h4>
          <p className="lok mot">123 Fitness Street Downtown City DC 12345</p>
          <h4 className="text-white fw-bold">Phone</h4>
          <p className="lok mot">(554) 123-4567</p>
          <h4 className="text-white fw-bold">Hours</h4>
          <p className="lok mot">Open 24/7</p>
        </div>
      </div>
      <hr className="my-divider"/>
        <div className="row pb-3 pt-3">
          <div className="col-md-6">
            <a href="#" className="lok hook text-left p-2">@ 2025 FitCore Gym . All rights reserved</a>
          </div>
          <div className="col-md-6">
            <p className="lok text-end p-2 mot">Lorem ipsum dolor sit amet consectetur </p>
          </div>
        </div>
      </div>
    </div>
  )
}
