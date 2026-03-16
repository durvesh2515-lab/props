function ImageSection(props) {
  return (
    <section
      className="image-section d-flex align-items-center text-center"
      style={{ backgroundImage: `url(${props.bg})` }}
    >
      <div className="container text-white">
        <h2>{props.title}</h2>
        <p>{props.text}</p>
      </div>
    </section>
  );
}

export default ImageSection;