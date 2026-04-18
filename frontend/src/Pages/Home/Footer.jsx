import React, { useEffect, useState } from "react";
import { Facebook, Twitter, Instagram, Github, Linkedin } from "lucide-react";
import Modal from "./Modal"; // Assuming the Modal component is available here

// Content for the modals
const MODAL_DATA = {
  "About Us": {
    title: "About CityCare",
    body: `CityCare is a civic complaint management system created to help citizens report public issues quickly and easily. Our goal is to make city services more transparent and responsive. Through this platform, users can submit complaints, track progress, and stay updated until the issue is resolved. We aim to build a cleaner, safer, and better-managed city by connecting people and authorities in one simple system.`,
  },

  "Our Mission": {
    title: "Our Mission",
    body: `Our mission is to make civic services faster, smarter, and more transparent. We want to create a simple way for people to report problems and help local authorities solve them efficiently. We believe that community participation and modern technology can make cities better places to live.`,
  },

  "Our Vision": {
    title: "Our Vision",
    body: `We envision a future where every city is clean, safe, and well-managed. CityCare aims to become a reliable platform where citizens and city officials work together to solve everyday problems quickly and effectively.`,
  },

  "How It Works": {
    title: "How CityCare Works",
    body: `1. Citizens submit a complaint with details and images.
2. The complaint is reviewed and assigned to the right department.
3. Authorities update the status as they work on the issue.
4. Users can track the progress until the problem is resolved.`,
  },

  "Report Issue": {
    title: "How to Report an Issue",
    body: `If you notice any problem in your area broken roads, drainage issues, streetlight failures, waste problems, or water supply issues you can report it here. Just provide the details, upload a photo if possible, and submit your complaint. Your report will be reviewed and forwarded to the right department for action.`,
  },

  "Why CityCare": {
    title: "Why Choose CityCare",
    body: `✔ Easy and quick complaint submission  
✔ Transparent issue tracking  
✔ Real-time updates and notifications  
✔ Direct connection with city authorities  
✔ Secure and reliable system  
✔ Encourages community participation  

CityCare helps citizens and authorities work together to solve civic problems efficiently.`,
  },

  Features: {
    title: "Key Features",
    body: `• Issue Reporting with Images  
• Submit complaints with photos and location
• Track status and progress updates
• Receive notifications on changes
• Department assignment and management
• Secure login and user accounts
• Easy-to-use dashboard`,
  },

  "User Roles": {
    title: "User Roles in CityCare",
    body: `Citizen: Can submit complaints, view updates, and track progress.
Authority/Admin: Manages complaints, assigns departments, and updates status.
Staff: Works on assigned complaints and updates progress.`,
  },

  Contact: {
    title: "Contact Support",
    body: `📞 Phone: +880-1843772750  
📧 Email: support@citycare.org  

Our support team is available Sunday to Thursday, 9 AM – 6 PM. 
We are always ready to help you.`,
  },

  "Privacy Policy": {
    title: "Privacy Policy",
    body: `Your privacy is extremely important to us. All personal information is securely stored and used only for:
• Issue verification  
• Account authentication  
• Communication updates  

We do not sell, trade, or share your data with third parties.`,
  },

  "Terms & Conditions": {
    title: "Terms & Conditions",
    body: `By using CityCare, you agree to provide accurate information and use the platform responsibly. Any misuse, false reports, or harmful behavior may result in account suspension.`,
  },

  "Community Guidelines": {
    title: "Community Guidelines",
    body: `• Be honest and respectful when submitting complaints.
           • Avoid fake reports or offensive content.
           • Help us keep the platform useful and positive for everyone.`,
  },

  FAQ: {
    title: "Frequently Asked Questions",
    body: `Q: Is CityCare free to use? 
A: Yes, it is free for all users 

Q: Can I edit my complaint after submitting? 
A: Yes, if the complaint has not been processed yet.

Q: How long does it take to resolve a complaint? 
A: Resolution time depends on the issue type and department response.`,
  },
};

const Footer = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "cityLight"
  );
  const [modalContent, setModalContent] = useState(null);

  useEffect(() => {
    const handleThemeChange = () => {
      const newTheme = localStorage.getItem("theme") || "cityLight";
      if (newTheme !== theme) {
        setTheme(newTheme);
      }
    };
    window.addEventListener("storage", handleThemeChange);
    return () => {
      window.removeEventListener("storage", handleThemeChange);
    };
  }, [theme]);

  const cardBgClass = theme === "cityLight" ? "bg-gray-200" : "bg-gray-900";
  const titleClass =
    theme === "cityLight" ? "text-blue-400" : "text-secondary";
  const linkHoverClass = "hover:text-white";
  const textClass =
    theme === "cityLight" ? "text-slate-800" : "text-slate-300";

  const openModal = (type) => {
    setModalContent(type);
  };

  const closeModal = () => {
    setModalContent(null);
  };

  const currentModalData = modalContent
    ? MODAL_DATA[modalContent]
    : { title: "", body: "" };

  return (
    <>
      <footer className={`${cardBgClass} text-white py-20`}>
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          {/* About Section */}
          <div>
            <h3 className={`text-secondary font-semibold mb-2`}>
              About CityCare
            </h3>
            <p className={`${textClass}`}>
              CityCare empowers citizens to report and resolve social issues
              through community-driven action.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`text-secondary font-semibold mb-2`}>Quick Links</h3>
            <ul className={`${textClass} font-semibold space-y-1`}>
              {["About Us", "Report Issue", "Contact", "Privacy Policy"].map(
                (link, i) => (
                  <li key={i}>
                    <button
                      onClick={() => openModal(link)}
                      className={`${linkHoverClass} block text-left transition duration-200`}
                    >
                      {link}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className={` text-secondary font-semibold mb-2`}>Connect</h3>
            <p className={`${textClass}`}>Email: support@citycare.org</p>
            <p className={`${textClass}`}>Phone: +880-1843772750</p>
            <div className={`mt-2 flex space-x-4 ${textClass}`}>
              <a
                href="https://www.facebook.com/share/1Fci8EX3Lr/"
                aria-label="Facebook"
                className={linkHoverClass}
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://github.com/jfoni"
                aria-label="Github"
                className={linkHoverClass}
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.instagram.com/onaura__/?__pwa=1"
                aria-label="Instagram"
                className={linkHoverClass}
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/jannatul-ferdous-oni-037542357/"
                aria-label="LinkedIn"
                className={linkHoverClass}
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-slate-700 pt-4 text-center text-slate-500 text-xs">
          © {new Date().getFullYear()} CivicConnect — All Rights Reserved
        </div>
      </footer>

      {/* Modal Renderer */}
      {modalContent && (
        <Modal
          title={currentModalData.title}
          body={currentModalData.body}
          isOpen={!!modalContent}
          onClose={closeModal}
        />
      )}
    </>
  );
};

export default Footer;
