import Link from 'next/link'

import { contentBox } from '../lib/style-utils'

export default () => (
  <footer className="footer" data-e2e="footer">
    Softwarehaus Dänen4 GmbH, Sonntagstraße 4, 10245&nbsp;Berlin
    &nbsp;&nbsp;|&nbsp; &nbsp;
    <Link href="/impressum">
      <a data-e2e="impress-link">Impressum & Datenschutzhinweis</a>
    </Link>
    <style jsx>{`
      .footer {
        ${contentBox}
        margin: 1.46154em 0;
        padding: 0.73077em 30px;
        text-align: center;
      }
    `}</style>
  </footer>
)
