import Button from "./Button";

function CTA() {
  return (
    <section className="cta" id="signup">
      <div className="container cta-inner">
        <h2>Open a free demat account</h2>
        <p>Modern platforms and apps, Rs 0 investments, and flat Rs 20 intraday and F&amp;O trades.</p>
        <Button variant="primary" href="#top">
          Sign up now
        </Button>
      </div>
    </section>
  );
}

export default CTA;
