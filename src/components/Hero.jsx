import Button from "./Button";

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1>Invest in everything</h1>
          <p>
            Online platform to invest in stocks, derivatives, mutual funds, and
            more.
          </p>
          <div className="hero-actions">
            <Button variant="primary" href="#signup">
              Sign up for free
            </Button>
            <Button variant="outline" href="#products">
              Explore products
            </Button>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <svg viewBox="0 0 400 260" role="img">
            <rect x="10" y="10" width="380" height="240" rx="14" fill="#f4f8fd" stroke="#dbe7f7" />
            <rect x="40" y="170" width="36" height="60" rx="4" fill="#9cc2ef" />
            <rect x="96" y="140" width="36" height="90" rx="4" fill="#79aae6" />
            <rect x="152" y="150" width="36" height="80" rx="4" fill="#79aae6" />
            <rect x="208" y="105" width="36" height="125" rx="4" fill="#5b95dc" />
            <rect x="264" y="80" width="36" height="150" rx="4" fill="#387ed1" />
            <rect x="320" y="55" width="36" height="175" rx="4" fill="#2a64ae" />
            <polyline
              points="58,150 114,118 170,128 226,84 282,58 338,34"
              fill="none"
              stroke="#ff5722"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default Hero;
