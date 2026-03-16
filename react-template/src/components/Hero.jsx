

function Hero(props) {
  return (
    <section
      className="hero-section d-flex align-items-center justify-content-center text-center"
      style={{ backgroundImage: `url(${props.bg})` }}
    >
      <div className="hero-content text-white">
        <h1>{props.title}</h1>
        <p>{props.text}</p>
      </div>
    </section>
  );
}

export default Hero;