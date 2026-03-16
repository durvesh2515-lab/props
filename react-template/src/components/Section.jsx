function Section(props) {
  return (
    <section className="py-5">
      <div className="container text-center">
        <h2>{props.title}</h2>
        <p>{props.text}</p>
      </div>
    </section>
  );
}

export default Section;