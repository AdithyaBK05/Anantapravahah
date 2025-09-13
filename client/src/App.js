import { FaBook, FaPalette } from 'react-icons/fa';
import './App.css';

function App() {
  return (
    <div className="App">
      
      {/* 1. The Title */}
      <h1>Welcome to Anantapravaha</h1>
      
      {/* 2. The Animation Placeholder */}
      <div className="animation-placeholder">
        {/* Placeholder for the graphic animation. To be added later. */}
      </div>

      {/* 3. The About Us section */}
      <div className="organization-details">
        <h2>About Us</h2>
        <p>
          Foundation dedicated to Scholarly Inquiry, Curation of Heritage, Antiquity, Artistry, and the Natural World by Preeth Khona.
        </p>
      </div>

      {/* 4. The Links section */}
      <div className="links-section">
        <a href="/research">
          <FaBook size={50} />
          <span>Research</span>
        </a>
        <a href="/cultural-wings">
          <FaPalette size={50} />
          <span>Cultural Wings</span>
        </a>
      </div>

      {/* 5. Founder's Quote */}
      <div className="quote-section">
        <blockquote>
          "Naan kodo quote hakbidi"
        </blockquote>
        <p className="founder-name">- Preeth Anna</p>
      </div>

      {/* 6. Contact Details */}
      <div className="contact-section">
        <h2>Contact Us</h2>
        <p>Email: preeth@anantapravahah.org</p>
        <p>Phone: +91 98765 43210</p>
        <p>Address: [Your Address Here]</p>
      </div>
      
    </div>
  );
}

export default App;