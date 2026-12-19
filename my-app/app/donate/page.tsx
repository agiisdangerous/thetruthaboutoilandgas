import Link from "next/link";
import "./donate.css";

const KOFI_USERNAME = "thetruthaboutoilandgas";
const kofiEmbedUrl = `https://ko-fi.com/${KOFI_USERNAME}/?hidefeed=true&widget=true&embed=true`;

export default function DonatePage() {
  return (
    <main id="top" className="site-shell donate-page-shell">
      <header className="site-header">
        <Link
          href="/"
          className="site-title"
          aria-label="The Truth About Oil and Gas home"
        >
          The Truth About Oil and Gas
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/articles">Articles</Link>
          <Link href="/donate" className="nav-donate" aria-current="page">
            Donate
          </Link>
        </nav>
      </header>

      <section className="donate-hero" aria-labelledby="donate-page-title">
        <div className="donate-card">
          <div className="donate-card-header">
            <h1 id="donate-page-title" className="donate-title">
              Help us report the truth about oil and gas
            </h1>
            <p className="donate-caption">
              Your donation will support more information, discussion, and
              action around deceptive practices in the oil and gas industry.
            </p>
          </div>

          <div className="donate-kofi-embed-wrap">
            <iframe
              src={kofiEmbedUrl}
              title="Ko-fi Donations for The Truth About Oil and Gas"
              className="donate-kofi-iframe"
              height="680"
            />
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <Link href="/">The Truth About Oil and Gas</Link>
      </footer>
    </main>
  );
}
