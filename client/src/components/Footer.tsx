export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-900 py-12 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-red-600 flex items-center justify-center font-bold text-white">
                F1
              </div>
              <span className="text-white font-bold">RACING</span>
            </div>
            <p className="text-gray-400 text-sm">
              Premium performance engineering for the ultimate racing experience.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              EXPLORE
            </h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-red-500 transition-all duration-300 hover:translate-x-1 inline-block">
                  Overview
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-all duration-300 hover:translate-x-1 inline-block">
                  Specifications
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-all duration-300 hover:translate-x-1 inline-block">
                  Technology
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-all duration-300 hover:translate-x-1 inline-block">
                  Team
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              LEGAL
            </h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-red-500 transition-all duration-300 hover:translate-x-1 inline-block">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-all duration-300 hover:translate-x-1 inline-block">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-all duration-300 hover:translate-x-1 inline-block">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              CONTACT
            </h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="mailto:info@f1racing.com" className="hover:text-red-500 transition-colors">
                  info@f1racing.com
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="hover:text-red-500 transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li>
                <p>Monaco, MC 98000</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2026 F1 Racing. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-red-500 transition-all duration-300 hover:scale-110 inline-block">
              Twitter
            </a>
            <a href="#" className="text-gray-400 hover:text-red-500 transition-all duration-300 hover:scale-110 inline-block">
              Instagram
            </a>
            <a href="#" className="text-gray-400 hover:text-red-500 transition-all duration-300 hover:scale-110 inline-block">
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
