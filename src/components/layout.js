import * as React from 'react';
import { Helmet } from "react-helmet";
import { Link, useStaticQuery, graphql } from 'gatsby'

import Aside from './aside'
import logo from '../images/logo.svg'

const Layout = ({ pageTitle, children, path }) => {
  const data = useStaticQuery(graphql`
  query {
    site {
      siteMetadata {
        title,
        siteUrl
      }
    }
  }
`);

  let utteranc = null
  if (path) utteranc = (
    <script src="https://utteranc.es/client.js"
            repo="wynsto/sample-html"
            issue-term={path}
            theme="github-light"
            crossOrigin="anonymous"
            async>
    </script>
  )

  return (
    <div className="site-root">
      <Helmet>
        <meta charSet="utf-8" />
        <title>{pageTitle} | {data.site.siteMetadata.title}</title>
        <link rel="canonical" href={data.site.siteMetadata.siteUrl} />
      </Helmet>
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="site-header__brand" to="/">
            <img className="site-header__mark" src={logo} alt="" width="30" height="30" />
            <span>{data.site.siteMetadata.title}</span>
          </Link>
          <nav className="site-nav" aria-label="Main navigation">
            <Link className="site-nav__link" activeClassName="is-active" to="/">
              Home
            </Link>
            <Link className="site-nav__link" activeClassName="is-active" to="/map">
              Map
            </Link>
          </nav>
        </div>
      </header>
      <div className="site-shell">
        <Aside />
        <main className="site-main">
          <section>{children}{utteranc}</section>
        </main>
      </div>
    </div>
  )
}
export default Layout
