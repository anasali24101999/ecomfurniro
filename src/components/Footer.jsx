import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-grid">
        <div>
          <h2>Funiro.</h2>
          <p>
            400 University Drive Suite 200 Coral
            <br />
            Gables,
            <br />
            FL 33134 USA
          </p>
        </div>
        <div>
          <span>Links</span>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <div>
          <span>Help</span>
          <a href="#">Payment Options</a>
          <a href="#">Returns</a>
          <a href="#">Privacy Policies</a>
        </div>
        <div>
          <span>Newsletter</span>
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter Your Email Address" />
            <button>SUBSCRIBE</button>
          </form>
        </div>
      </div>
      <div className="copyright">2023 furino. All rights reverved</div>
    </footer>
  );
}
