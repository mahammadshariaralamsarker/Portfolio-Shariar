import React from "react";
function Footer() {
  return (
    <footer className="w-full py-6 border-t border-gray-100 bg-white">
      <p className="text-sm text-center text-dark-content w-full">
        © {new Date().getFullYear()} Mahammad Shariar Alam Sarker · Built with
        <span className="text-gradient font-semibold"> React</span> &
        <span className="text-gradient font-semibold"> Tailwind CSS</span>
      </p>
    </footer>
  );
}
export default Footer;
