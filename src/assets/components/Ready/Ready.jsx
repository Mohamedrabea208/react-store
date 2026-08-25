
export default function Ready() {
  return (
    <div className="container mb-5">
      <div className="header text-center">
        <h2 className="fw-bold text-dark">ReadyTo Start Your Fitness Journey</h2>
        <p className="lok">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente aspernatur ducimus error quibusdam fuga officiis!</p>
      </div>
      <div className="row mesk p-5 mt-5">
        <div className="col-md-6 ">
            <label id="first" className="fw-bold text-dark mb-2">First Name</label>
            <input type="text" form="first" placeholder="Enter Your First name" className="w-100 p-2 rounded-pill"/>
        </div>
        <div className="col-md-6 ">
            <label id="last " className="fw-bold text-dark mb-2">Last Name</label>
            <input type="text" form="last" placeholder="Enter Your Last name" className="w-100 p-2 rounded-pill"/>
        </div>

        <div className="col-md-12">
            <div className="email mt-2">
                <label id="Email" className="fw-bold text-dark mb-2">Email Address</label>
            <input type="email" form="email" placeholder="Enter Your email@example.com"className="w-100 p-2 rounded-pill"/>
            </div>
            <div className="phone mt-2">
                <label id="number" className="fw-bold text-dark mb-2 ">Phone Number</label>
            <input type="number" form="number" placeholder="(555) 123-4567"className="w-100 p-2 rounded-pill"/>
            </div>
            <div className="goals mt-2">
                <label id="goals" className="fw-bold text-dark mb-2">Fitness Goals</label>
            <input type="textarea" form="number" placeholder="Tell us about your fitness goals and what you hope to achieve"className="w-100 p-4 rounded-pill"/>
            </div>
            <button className="w-100 bg-black text-white rounded-pill mt-3 text-center p-2 fs-5 fw-bold">Join FitCore Today</button>
            <div className="text-center mt-2">
                <p className="lok">Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
            </div>
        </div>
      </div>
    </div>
  )
}
