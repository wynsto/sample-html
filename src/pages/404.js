import * as React from "react"
import { Link } from "gatsby"

const NotFoundPage = () => {
  return (
    <div className="not-found">
      <span className="not-found__code">404</span>
      <h1 className="not-found__title">Page not found</h1>
      <p className="not-found__text">
        Sorry, we couldn’t find what you were looking for.
      </p>
      <Link className="not-found__link" to="/">Go home</Link>
      {process.env.NODE_ENV === "development" ? (
        <p className="not-found__hint">
          Try creating a page in <code>src/pages/</code>.
        </p>
      ) : null}
    </div>
  )
}

export default NotFoundPage
