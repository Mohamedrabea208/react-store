import gemImg from"../../../../src/assets/gem.jpg"
export default function Transform() {
  return (
    <div className="parant container">
      <div className="row">
        <div className="col-md-6 d-flex align-items-center">
          <div className="addres text-center ">
            <h1 className="head fw-bold fs-8">Transform Your Body at Fitcore Gym</h1>
            <p className="test">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas
              cupiditate molestiae fugiat, iusto repudiandae minima, ducimus
              tempora odit accusamus, eius ea quaerat obcaecati!
            </p>
            <button className="btn   " >Start Your Journey</button>
            <button className="btn ">Learn More</button>
          </div>
        </div>
        <div className="col-md-6">
          <div className="img mb-5">
            <img className="imges" src={gemImg} alt="gem" />
          </div>
        </div>
      </div>
    </div>
  )
};
