function QuoteItem({ children, author, role, avatar }) {
  return (
    <div className="row justify-content-center mb-4">
      <div className="col-12 col-md-10 col-lg-7">
        <figure className="card cita-card mb-0">
          <div className="card-body p-4 d-flex flex-column flex-sm-row align-items-center gap-4">
            {avatar && (
              <img src={avatar} alt={author} className="cita-avatar" />
            )}

            <div>
              <blockquote className="blockquote fs-6 fst-italic text-dark mb-3">
                <p className="mb-0 fs-5">“{children}”</p>
              </blockquote>

              <figcaption className="mb-0">
                <span className="cita-author">{author}</span>
                {role && <small className="text-muted fs-5">{role}</small>}
              </figcaption>
            </div>
          </div>
        </figure>
      </div>
    </div>
  );
}

export default QuoteItem;
