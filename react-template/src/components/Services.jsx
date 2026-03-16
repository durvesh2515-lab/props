function Services() {
  return (
    <div className="container py-5">
      <div className="row text-center">

        <div className="col-lg-4 col-md-6 mb-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
            alt="icon"
            style={{ width: "60px" }}
          />
          <h3 className="mt-3">Business Strategy</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nesciunt
            voluptate.
          </p>
          <button className="btn btn-success">Learn More</button>
        </div>

        <div className="col-lg-4 col-md-6 mb-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1055/1055672.png"
            alt="icon"
            style={{ width: "60px" }}
          />
          <h3 className="mt-3">Web Development</h3>
          <p>
            We create modern responsive websites using React and Bootstrap.
          </p>
          <button className="btn btn-success">Learn More</button>
        </div>

        <div className="col-lg-4 col-md-6 mb-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1055/1055646.png"
            alt="icon"
            style={{ width: "60px" }}
          />
          <h3 className="mt-3">Digital Marketing</h3>
          <p>
            Grow your business using our digital marketing strategies.
          </p>
          <button className="btn btn-success">Learn More</button>
        </div>

      </div>
    </div>
  );
}

export default Services;