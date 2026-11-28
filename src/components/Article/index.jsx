import { Children, useState } from "react";

import "@/styles/legacy.css";

let counter = 0;

function Article({ children, img, alt, btnText = "Ver más" }) {
  const [titleNode, firstContent, ...extraContent] = Children.toArray(children);

  const [articleId] = useState(() => `articulo-${++counter}`);

  return (
    <article className="row px-5 mt-5">
      <div className="col-7">
        <h2 className="display-6 text-center mb-5">
          {titleNode.props.children}
        </h2>

        <p className="texto-normal mt-3">{firstContent.props.children}</p>

        <div className="collapse" id={articleId}>
          {extraContent.map((text, idx) => (
            <p key={`${articleId}-${idx}`} className="texto-normal mt-2">
              {text.props.children}
            </p>
          ))}
        </div>

        <div className="d-grid gap-2 col-6 mx-auto mt-4">
          <button
            className="btn btn-primary"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target={"#" + articleId}
            aria-expanded="false"
            aria-controls={articleId}
          >
            {btnText}
          </button>
        </div>
      </div>
      <div className="col-5">
        <img
          className="img-fluid mx-auto d-block rounded-4"
          alt={alt}
          src={img}
        />
      </div>
    </article>
  );
}

export default Article;
