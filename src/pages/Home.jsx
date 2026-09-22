import { Link } from 'react-router-dom';
import '../styles/landing.css';

const roles = [
  { key: 'student', label: 'Students', eyebrow: 'Discover and learn', description: 'Find the right title, manage your loans, and stay ahead of due dates.', items: ['Search the full catalogue', 'Track active rentals', 'View fine history'] },
  { key: 'librarian', label: 'Librarians', eyebrow: 'Keep circulation moving', description: 'Process returns, oversee borrowing activity, and support every reader.', items: ['Manage inventory', 'Process check-outs', 'Monitor overdue books'] },
  { key: 'admin', label: 'Administrators', eyebrow: 'See the bigger picture', description: 'Manage people, resources, and system activity from one secure place.', items: ['Manage users and staff', 'Review reports', 'Control the catalogue'] },
];

const steps = [
  ['01', 'Search with confidence', 'Browse titles and availability before you visit the library.'],
  ['02', 'Borrow or reserve', 'Move from discovery to checkout without losing track of a title.'],
  ['03', 'Stay on schedule', 'Keep your returns and fine information clear in one dashboard.'],
];

export default function Home() {
  return (
    <div className="landing-page">
      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-glow landing-glow-one" />
        <div className="landing-glow landing-glow-two" />
        <div className="landing-container landing-hero-content">
          <div className="landing-copy">
            <p className="landing-kicker"><span /> Academic library platform</p>
            <h1 id="landing-title">Your library, <em>made simpler.</em></h1>
            <p className="landing-intro">Bibliotech brings books, borrowers, and library teams together in a calm, secure workspace built for campus life.</p>
            <div className="landing-actions">
              <Link className="landing-button landing-button-primary" to="/register">Create an account <span aria-hidden="true">&rarr;</span></Link>
              <Link className="landing-button landing-button-secondary" to="/books">Explore the catalogue</Link>
            </div>
            <div className="landing-trust"><span className="landing-trust-mark">✓</span> Role-based access for students, librarians, and administrators</div>
          </div>
          <aside className="landing-overview-card" aria-label="Bibliotech platform overview">
            <div className="landing-card-icon" aria-hidden="true">B</div>
            <p className="landing-card-eyebrow">Built for campus life</p>
            <h2>Everything in its place.</h2>
            <p>Manage the complete library journey with focused tools for every member of your institution.</p>
            <div className="landing-overview-list">
              <div><strong>Catalogue</strong><span>Discover titles and availability</span></div>
              <div><strong>Circulation</strong><span>Keep loans and returns on track</span></div>
              <div><strong>Insights</strong><span>Make informed library decisions</span></div>
            </div>
            <Link to="/login" className="landing-overview-link">Sign in to your account <span aria-hidden="true">&rarr;</span></Link>
          </aside>
        </div>
      </section>
      <section className="landing-metrics" aria-label="Platform highlights"><div className="landing-container landing-metrics-grid"><div><strong>One place</strong><span>for every library workflow</span></div><div><strong>Three roles</strong><span>with focused workspaces</span></div><div><strong>Secure access</strong><span>with authenticated sessions</span></div></div></section>
      <section className="landing-section landing-container" id="features"><div className="landing-section-heading"><p>Designed around people</p><h2>Every role gets the tools it needs.</h2></div><div className="landing-role-grid">{roles.map((role, index) => <article className="landing-role-card" key={role.key}><span className="landing-role-number">0{index + 1}</span><p>{role.eyebrow}</p><h3>{role.label}</h3><span className="landing-role-rule" /><div>{role.description}</div><ul>{role.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></section>
      <section className="landing-flow-section" id="about"><div className="landing-container"><div className="landing-section-heading"><p>A clearer borrowing journey</p><h2>From search to return, without the guesswork.</h2></div><div className="landing-steps">{steps.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="landing-cta landing-container"><div><p>Ready when you are</p><h2>Bring your library into focus.</h2><span>Start exploring the catalogue or create your account today.</span></div><Link className="landing-button landing-button-primary" to="/register">Get started <span aria-hidden="true">&rarr;</span></Link></section>
    </div>
  );
}
