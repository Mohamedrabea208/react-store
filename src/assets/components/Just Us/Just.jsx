import gemImg2 from "../../../assets/gem2.jpeg";

export default function Just() {
  return (
    <div className="container mb-5">
      <div id="carouselExample" className="carousel slide">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="row">
              <div className="col-md-6">
                <img src={gemImg2} className="d-block w-100" alt="..." />
              </div>
              <div className="just col-md-6">
                <h3 className="fw-bold">More Than Just a Gym</h3>
                <div className="gem">
                  <div className="gem1">
                    <h4 className="fw-bold">Group Classes</h4>
                    <p className="text-center lok">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                  </div>
                  <div className="gem2">
                    <h4 className="fw-bold">Nutrition Guidance</h4>
                    <p className="text-center lok">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                  </div>
                  <div className="gem3">
                    <h4 className="fw-bold">Recovery Zone</h4>
                    <p className="text-center lok">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="row">
              <div className="col-md-6">
                <img src={gemImg2} className="d-block w-100" alt="..." />
              </div>
              <div className="just col-md-6">
                <h3 className="fw-bold">More Than Just a Gym</h3>
                <div className="gem">
                  <div className="gem1">
                    <h4 className="fw-bold">Group Classes</h4>
                    <p className="text-center lok">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                  </div>
                  <div className="gem2">
                    <h4 className="fw-bold">Nutrition Guidance</h4>
                    <p className="text-center lok">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                  </div>
                  <div className="gem3">
                    <h4 className="fw-bold">Recovery Zone</h4>
                    <p className="text-center lok">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="row">
              <div className="col-md-6">
                <img src={gemImg2} className="d-block w-100" alt="..." />
              </div>

              <div className="just col-md-6">
                <h3 className="fw-bold text-dark">More Than Just a Gym</h3>

                <div className="gem">
                  <div className="gem1">
                    <h4 className="fw-bold text-dark">Group Classes</h4>
                    <p className="text-center lok">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                  </div>

                  <div className="gem2">
                    <h4 className="fw-bold text-dark">Nutrition Guidance</h4>
                    <p className="text-center lok">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                  </div>

                  <div className="gem3">
                    <h4 className="fw-bold text-dark">Recovery Zone</h4>
                    <p className="text-center lok">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}