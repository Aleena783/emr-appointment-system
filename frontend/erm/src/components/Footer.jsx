import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm">&copy; {new Date().getFullYear()} EMR Appointment System. All rights reserved.</p>
          {/* <p className="text-sm text-gray-400 mt-1">Designed by Aleena Biju</p> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
