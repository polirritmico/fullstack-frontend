function QuoteItem({ children, author, role, isFirst }) {
  return (
    <div className={`row ${isFirst ? "pt-5" : ""}`}>
      <div className={`col-12 mb-3 ${isFirst ? "mt-5" : ""}`}>
        <figure className="text-center">
          <blockquote className="blockquote mt-5">
            <p className="texto-normal text-dark text-center fs-5 fst-italic">
              “{children}”
            </p>
          </blockquote>

          <figcaption className="blockquote texto-fuerte text-black fs-4 text-center mx-auto p-2">
            — {author}, <cite title={role}>{role} —</cite>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

export default QuoteItem;
