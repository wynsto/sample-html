import * as React from "react"
import { graphql, Link } from 'gatsby'
import Layout from '../components/layout'

// markup
const IndexPage = ({data}) => {
  return (
    <Layout pageTitle={data.site.siteMetadata.title}>
      <div className="page-intro">
        <span className="page-intro__eyebrow">Notes</span>
        <h1 className="page-intro__title">{data.site.siteMetadata.title}</h1>
        <p className="page-intro__subtitle">
          Notes on engineering, algorithms, and things worth remembering.
        </p>
      </div>
      <div className="note-list">
        {
          data.allMdx.nodes.map((node) => (
            <Link className="note-card" key={node.id} to={`/${node.slug}`}>
              <div className="note-card__meta">
                <span className="note-card__dot" aria-hidden="true" />
                <span>{node.frontmatter.date}</span>
              </div>
              <h2 className="note-card__title">{node.frontmatter.title}</h2>
              <p className="note-card__excerpt">{node.excerpt}</p>
              <span className="note-card__more">Read note &rarr;</span>
            </Link>
          ))
        }
      </div>
    </Layout>
  )
}

export const query = graphql`
  query {
    allMdx(sort: {fields: id, order: DESC}) {
      nodes {
        id
        excerpt
        slug
        frontmatter {
          date
          title
        }
      }
    }
    site {
      siteMetadata {
        title
      }
    }
  }
`

export default IndexPage
