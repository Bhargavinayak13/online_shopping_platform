import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => (
  <footer className="bg-gray-900 text-gray-300 mt-auto" role="contentinfo">
    <div className="max-w-7xl mx-auto px-4 py-10 sm:py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <section aria-labelledby="footer-brand">
          <h2 id="footer-brand" className="text-2xl font-bold text-white mb-3">
            Shop<span className="text-yellow-400">Ease</span>
          </h2>
          <p className="text-sm leading-relaxed">
            Your one-stop destination for online shopping. Quality products, best prices, and fast delivery across India.
          </p>
          <p className="text-xs text-gray-500 mt-4">Trusted by thousands of happy shoppers.</p>
        </section>

        <section aria-labelledby="footer-links">
          <h3 id="footer-links" className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/products" className="hover:text-white transition">All Products</Link></li>
            <li><Link to="/products?sortBy=price&sortDir=desc" className="hover:text-white transition">Top Deals</Link></li>
            <li><Link to="/products?sortBy=createdAt&sortDir=desc" className="hover:text-white transition">New Arrivals</Link></li>
          </ul>
        </section>

        <section aria-labelledby="footer-legal">
          <h3 id="footer-legal" className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
            Legal
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition">Terms & Conditions</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Contact Us</Link></li>
          </ul>
        </section>

        <section aria-labelledby="footer-contact">
          <h3 id="footer-contact" className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
            Contact
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <FiMail className="flex-shrink-0 text-primary-400" aria-hidden="true" />
              <a href="mailto:support@shopease.com" className="hover:text-white transition">support@shopease.com</a>
            </li>
            <li className="flex items-center gap-2">
              <FiPhone className="flex-shrink-0 text-primary-400" aria-hidden="true" />
              <a href="tel:+919876543210" className="hover:text-white transition">+91 98765 43210</a>
            </li>
            <li className="flex items-start gap-2">
              <FiMapPin className="flex-shrink-0 text-primary-400 mt-0.5" aria-hidden="true" />
              <span>Bangalore, Karnataka, India</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
    <div className="border-t border-gray-800">
      <p className="text-center py-4 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} ShopEase. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
