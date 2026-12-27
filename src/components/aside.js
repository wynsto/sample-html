import * as React from 'react';
import { Link } from 'gatsby'
import logo from '../images/logo.svg'

const externalLinks = [
  { label: '汇率查询网', url: 'https://fxrate.cn' },
  { label: '香港汇率查询网', url: 'https://hk.fxrate.cn' },
  { label: '每日流量统计', url: 'https://dailydatausage.houyewei.com' },
]

const Aside = () => (
  <aside className="site-sidebar">
    <div className="profile-card">
      <img className="profile-card__avatar" src={logo} alt="Wynston" width="44" height="44" />
      <div className="profile-card__name">Wynston</div>
      <p className="profile-card__bio">
        Notes on engineering, algorithms, and things worth remembering.
      </p>
    </div>
    <nav className="sidebar-nav" aria-label="Sections">
      <Link className="sidebar-nav__link" activeClassName="is-active" to="/">
        All notes
      </Link>
      <Link className="sidebar-nav__link" activeClassName="is-active" to="/map">
        Map
      </Link>
    </nav>
    <div className="sidebar-section">
      <div className="sidebar-section__title">常用链接</div>
      <div className="sidebar-links">
        {externalLinks.map(({ label, url }) => (
          <a
            key={url}
            className="sidebar-link"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{label}</span>
            <span className="sidebar-link__arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </div>
  </aside>
)

export default Aside
