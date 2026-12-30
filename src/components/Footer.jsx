import { footerColumns } from "../data/content";

function Footer() {
  return (
    <footer className="footer" id="support">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#top" className="logo">
            <span className="logo-mark">Z</span>
            <span className="logo-text">Zerodha</span>
          </a>
          <p>&copy; {new Date().getFullYear()} Zerodha Clone. Student project.</p>
        </div>

        {footerColumns.map((col) => (
          <div className="footer-col" key={col.title}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#top">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container footer-legal">
        <p>
          This is a student clone project created for learning purposes only and
          is not affiliated with Zerodha. Investments in securities markets are
          subject to market risks; read all related documents carefully before
          investing.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
