// import React from "react";
// import Image from "next/image";
// import Link from "next/link";


// const Footer = () => {
//   return (
//     <>
//       <div className="bg-[#0D0D0D] py-12 md:pt-12 px-4 sm:px-6 lg:px-8  pb-6">
//         <div className="max-w-7xl mx-auto text-white">
//           <div className="flex flex-col sm:flex-row ">
//             <div className=" sm:w-[30%] lg:w-[45%] flex flex-col items-center justify-center sm:items-start sm:justify-start  m-5">
//               <div className="w-[100px] h-[100px] sm:h-[150px] sm:w-[150px]">
//                 <Image
//                   src="/assets/Footer/FooterLogo.png"
//                   alt="Jumbologo"
//                   width={150}
//                   height={150}
//                 />
//               </div>
//               <div className="pt-4 hidden lg:block">
//                 &copy; Jumbo Blockchain 2024 All Rights Reserved
//               </div>
//             </div>
//             <div className="sm:w-[70%] lg:w-[55%] flex justify-between m-5  ">
//               <div className="pr-5">
//                 <div className="text-lg sm:text-xl lg:text-2xl font-semibold pb-4 lg:pb-5">
//                   Pages
//                 </div>

//                 <ul>
//                   {internalLinks.map((item, index) => (
//                     <Link href={item.href} key={index} target="_blank">
//                       <li className="text-[#CCCCCC] text-[10px] sm:text-sm lg:text-lg font-medium pt-2">
//                         {item.name}
//                       </li>
//                     </Link>
//                   ))}
//                 </ul>
//               </div>
//               <div className="pr-5">
//                 <div className="text-lg sm:text-xl lg:text-2xl font-semibold pb-4 lg:pb-5">
//                   Community
//                 </div>
//                 <ul>
//                   {socialMedia.map((item, index) => (
//                     <Link href={item.href} key={index} target="_blank">
//                     <li className="text-[#CCCCCC] text-[10px] sm:text-sm lg:text-lg font-medium pt-2">
//                       {item.name}
//                     </li>
//                   </Link>
//                   ))}
//                 </ul>
//               </div>
//               <div>
//                 <div className="text-lg sm:text-xl lg:text-2xl font-semibold pb-4 lg:pb-5">
//                   Legal
//                 </div>
//                 <ul>
//                   {legalLinks.map((item, index) => (
//                    <Link href={item.href} key={index} target="_blank">
//                    <li className="text-[#CCCCCC] text-[10px] sm:text-sm lg:text-lg font-medium pt-2">
//                      {item.name}
//                    </li>
//                  </Link>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//           </div>
//           <div className="relative pt-6">
//             <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#C980FF] "></div>
//           </div>
//           <div className="text-[10px] sm:text-base pt-4 text-center lg:hidden">
//             &copy; Jumbo Blockchain 2024 All Rights Reserved
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Footer;

// const internalLinks = [
//   {
//     name: "Home",
//     href: "/",
//   },
//   {
//     name: "Explorer",
//     href: "https://jumboscan.jumbochain.org/",
//   },
//   {
//     name: "Documentation",
//     href: "https://docs.jumbochain.org/",
//   },
//   {
//     name: "White Paper",
//     href: "/whitePaper",
//   },
//   {
//     name: "Become Validator",
//     href: "/validator",
//   },
//   {
//     name: "Investment Portfolio",
//     href: "https://portfolio.jumbochain.org/",
//   },
//   {
//     name: "News & Media",
//     href: "/news",
//   },
// ];

// const socialMedia = [
//   {
//     name: "X (Twitter)",
//     href: "https://x.com/jumboblockchain",
//   },
//   {
//     name: "Linkedin",
//     href: "https://www.linkedin.com/company/jumboblockchain/",
//   },
//   {
//     name: "Medium",
//     href: "https://jumbochain.medium.com",
//   },
//   {
//     name: "Discord",
//     href: "https://discord.com/invite/CXhPJvhR9b",
//   },
//   {
//     name: "Facebook",
//     href: "https://www.facebook.com/jumbochainglob",
//   },
//   {
//     name: "Instagram",
//     href: "https://www.instagram.com/jumboblockchain/",
//   },

//   {
//     name: "Telegram",
//     href: "https://t.me/jumbochainofficial",
//   },
// ];

// const legalLinks = [
//   {
//     name: "Privacy Policy",
//     href: "/privacy",
//   },
//   {
//     name: "Terms of Use",
//     href: "/terms",
//   },
// ];


import {
  ChevronRight,
  Facebook,
  Instagram
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaDiscord, FaLinkedin } from "react-icons/fa";
import { FaMedium, FaTelegram, FaXTwitter } from "react-icons/fa6";
const Footer = () => {
  return (
    <footer className="relative pt-16 pb-8 overflow-hidden bg-black/30">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(#7C35C5_1px,transparent_1px)] [background-size:20px_20px] opacity-5"></div>
      </div>

      {/* Gradient separators */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00FEBD]/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Logo and Content Area */}
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-10">
          {/* Logo and description */}
          <div className="md:col-span-4 lg:col-span-4">
            <div className="flex flex-col items-center md:items-start">
              <div className="mb-6 transition-transform hover:scale-105 duration-300">
                <Image
                  src="/assets/Footer/FooterLogo.png"
                  alt="Jumbo Blockchain"
                  width={150}
                  height={150}
                  className="w-[120px] h-[120px] lg:w-[150px] lg:h-[150px]"
                />
              </div>

              <p className="text-gray-400 text-sm mb-6 max-w-md text-center md:text-left">
                Elevating blockchain technology with innovative solutions for a sustainable and decentralized future.
              </p>

              {/* Social Media Icons */}
              <div className="flex space-x-4 mb-8">
                <SocialIcon href="https://x.com/jumboblockchain" icon={<FaXTwitter size={18} />} label="X (Twitter)" />
                <SocialIcon href="https://www.linkedin.com/company/jumboblockchain/" icon={<FaLinkedin size={18} />} label="LinkedIn" />
                <SocialIcon href="https://jumbochain.medium.com" icon={<FaMedium size={18} />} label="Medium" />
                <SocialIcon href="https://www.facebook.com/jumbochainglob" icon={<Facebook size={18} />} label="Facebook" />
                <SocialIcon href="https://www.instagram.com/jumboblockchain/" icon={<Instagram size={18} />} label="Instagram" />
                <SocialIcon href="https://discord.com/invite/CXhPJvhR9b" icon={<FaDiscord size={18} />} label="Discord" />
                <SocialIcon href="https://t.me/jumbochainofficial" icon={<FaTelegram size={18} />} label="Telegram" />
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-8 md:col-span-4 grid grid-cols-2 md:grid-cols-3 gap-8">
            {/* Pages */}
            <div className="flex items-center justify-center flex-col md:block">
              <h3 className="text-[#e7e1e1] text-lg font-bold mb-4 relative inline-flex items-center justify-center">
                Pages
                <span className="absolute -bottom-1 left-0 w-12 h-[2px] bg-gradient-to-r from-[#7C35C5] to-[#00FEBD]"></span>
              </h3>
              <ul className="space-y-2">
                {internalLinks.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      target={item.href.startsWith('http') ? "_blank" : "_self"}
                      className="flex items-center text-gray-400 hover:text-[#00FEBD] transition-colors duration-300 text-sm group"
                    >
                      <ChevronRight size={16} className="mr-1 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Community */}
            <div className="flex items-center justify-center flex-col md:block">
              <h3 className="text-[#e7e1e1] text-lg font-bold mb-4 relative inline-flex items-center justify-center">
                Community
                <span className="absolute -bottom-1 left-0 w-12 h-[2px] bg-gradient-to-r from-[#7C35C5] to-[#00FEBD]"></span>
              </h3>
              <ul className="space-y-2">
                {socialMedia.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      target="_blank"
                      className="flex items-center text-gray-400 hover:text-[#00FEBD] transition-colors duration-300 text-sm group"
                    >
                      <ChevronRight size={16} className="mr-1 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div className="flex items-center justify-center flex-col md:block">
              <h3 className="text-[#e7e1e1] text-lg font-bold mb-4 relative inline-flex items-center justify-center">
                Legal
                <span className="absolute -bottom-1 left-0 w-12 h-[2px] bg-gradient-to-r from-[#7C35C5] to-[#00FEBD]"></span>
              </h3>
              <ul className="space-y-2">
                {legalLinks.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      className="flex items-center text-gray-400 hover:text-[#00FEBD] transition-colors duration-300 text-sm group"
                    >
                      <ChevronRight size={16} className="mr-1 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Copyright */}
        <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Jumbo Blockchain. All Rights Reserved.
            </p>
            <div className="mt-4 md:mt-0">
              <div className="flex items-center text-gray-500 text-xs">
                <span className="inline-block w-2 h-2 rounded-full bg-[#00FEBD] mr-2"></span>
                <span>All systems operational</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Social Icon Component
const SocialIcon = ({ href, icon, label }: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) => (
  <Link
    href={href}
    target="_blank"
    aria-label={label}
    className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-gradient-to-r from-[#7C35C5] to-[#00FEBD] hover:text-[#e7e1e1] transition-all duration-300"
  >
    {icon}
  </Link>
);

export default Footer;

const internalLinks = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Explorer",
    href: "https://jumboscan.jumbochain.org/",
  },
  {
    name: "Documentation",
    href: "https://docs.jumbochain.org/docs/Getting%20Started/Pioneering%20the%20Future%20-%20Innovations%20at%20Jumbo%20Blockchain",
  },
  {
    name: "White Paper",
    href: "/whitePaper",
  },
  {
    name: "Become Validator",
    href: "/validator",
  },
  {
    name: "Investment Portfolio",
    href: "https://portfolio.jumbochain.org/",
  },
  {
    name: "News & Media",
    href: "/news",
  },
];

const socialMedia = [
  {
    name: "X (Twitter)",
    href: "https://x.com/jumboblockchain",
  },
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/company/jumboblockchain/",
  },
  {
    name: "Medium",
    href: "https://jumbochain.medium.com",
  },
  {
    name: "Discord",
    href: "https://discord.com/invite/CXhPJvhR9b",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/jumbochainglob",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/jumboblockchain/",
  },
  {
    name: "Telegram",
    href: "https://t.me/jumbochainofficial",
  },
];

const legalLinks = [
  {
    name: "Privacy Policy",
    href: "/privacy",
  },
  {
    name: "Terms of Use",
    href: "/terms",
  },
  {
    name: "FAQ",
    href: "/faq"
  }
];