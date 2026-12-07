import Breadcrumbs from './Breadcrumbs.jsx'
import Seo from './Seo.jsx'

/** Shared header for all inner pages: SEO + breadcrumb + title + intro. */
export default function PageHeader({ title, intro, path }) {
  return (
    <header className="page-head">
      <Seo title={title} path={path} />
      <div className="container">
        <Breadcrumbs current={title} />
        <h1>{title}</h1>
        {intro && <p className="lead">{intro}</p>}
      </div>
    </header>
  )
}
