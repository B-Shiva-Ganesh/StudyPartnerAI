export default function Pricing() {

  return (

    <section className="section">

      <div className="container">

        <h2 className="section-title">
          Pricing
        </h2>

        <div className="grid-3">

          <div className="price-card">

            <h2>Free</h2>

            <div className="price">₹0</div>

            <p>Perfect for getting started.</p>

            <br />

            <p>✔ AI Chat</p>
            <p>✔ PDF Upload</p>
            <p>✔ Basic Summaries</p>

          </div>

          <div className="price-card">

            <h2>Pro</h2>

            <div className="price">₹299</div>

            <p>For serious learners.</p>

            <br />

            <p>✔ Unlimited Uploads</p>
            <p>✔ Flashcards</p>
            <p>✔ Quiz Generator</p>
            <p>✔ Priority AI</p>

          </div>

          <div className="price-card">

            <h2>Enterprise</h2>

            <div className="price">Custom</div>

            <p>Schools & Universities.</p>

            <br />

            <p>✔ Multi-user</p>
            <p>✔ Admin Dashboard</p>
            <p>✔ Analytics</p>

          </div>

        </div>

      </div>

    </section>

  );

}
