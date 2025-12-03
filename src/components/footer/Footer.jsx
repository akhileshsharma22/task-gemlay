import React from "react";
import { Facebook, Instagram, Youtube, Phone, Mail, MapPin } from "lucide-react";

const footerColumns = [
  {
    title: "OUR SERVICES",
    items: [
      "Gold Rates",
      "Digital Gold",
      "Various Payment Method",
      "Financing Options",
      "Garnet Lanee Assurance",
      "Franchise Enquiry",
    ],
  },
  {
    title: "OUR POLICIES",
    items: [
      "15-Day Returns",
      "Free Shipping",
      "Lifetime Exchange Policy",
      "Return and Refund Policy",
      "Terms & Conditions on Offers",
    ],
  },
  {
    title: "JEWELLERY KNOWLEDGE",
    items: [
      "Gold Guide",
      "Diamond Guide",
      "Jewellery Guide",
      "Solitaire Diamond Guide",
      "Gemstone Guide",
      "Certification Guide",
      "Jewellery Gifting",
    ],
  },
  {
    title: "ABOUT US",
    items: [
      "Our Vision",
      "Why Garnet",
      "Blog",
      "Our Story",
      "Our Process",
      "Our Team",
      "Reviews and Ratings",
      "Press Release",
    ],
  },
];

const Footer = () => {
  return (
    <footer className="w-full text-gray-700 bg-[#F1FAF7]">

      <div className="py-6 border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="text-sm text-gray-600 mb-3">
            WE WOULD LOVE TO MEET YOU ON OUR HANDLES
          </div>

          <div className="flex items-center justify-center gap-4">
            <a className="p-2 rounded-full bg-white border border-gray-200 shadow-sm hover:shadow-md">
              <Facebook size={18} className="text-[#1877F2]" />
            </a>
            <a className="p-2 rounded-full bg-white border border-gray-200 shadow-sm hover:shadow-md">
              <Instagram size={18} className="text-[#E4405F]" />
            </a>
            <a className="p-2 rounded-full bg-white border border-gray-200 shadow-sm hover:shadow-md">
              <Youtube size={18} className="text-[#FF0000]" />
            </a>
          </div>
        </div>
      </div>

      <div className="w-full bg-gradient-to-b from-[#F1FAF7] to-[#ECF7F4]">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10">

            {footerColumns.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold text-gray-800 mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-3 text-sm text-gray-600">
                  {col.items.map((it) => (
                    <li key={it} className="flex items-start gap-3">
                      <span className="text-emerald-700 mt-1">▸</span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h4 className="text-sm font-semibold text-gray-800 mb-4">
                Get In Touch
              </h4>

              <div className="space-y-4 text-sm text-gray-700">

                <div className="flex items-start gap-3">
                  <Phone size={16} className="text-emerald-700 mt-1" />
                  <div>
                    <div className="font-medium text-gray-800">
                      Toll Free: 1800-202-0720
                    </div>
                    <div className="text-xs text-gray-500">
                      Monday to Saturday (10 AM to 7 PM)
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-emerald-700" />
                  <a href="mailto:info@garnetlanee.com" className="text-gray-700">
                    info@garnetlanee.com
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-emerald-700 mt-1" />
                  <div>
                    Shop 19, Sector 52, JGF,
                    <br /> Mehndi Airport Road, 160055
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-2">
                  <a className="p-2 rounded-full bg-white border border-gray-200 shadow-sm">
                    <Facebook size={16} className="text-[#1877F2]" />
                  </a>
                  <a className="p-2 rounded-full bg-white border border-gray-200 shadow-sm">
                    <Instagram size={16} className="text-[#E4405F]" />
                  </a>
                  <a className="p-2 rounded-full bg-white border border-gray-200 shadow-sm">
                    <Youtube size={16} className="text-[#FF0000]" />
                  </a>
                </div>

                <div className="mt-4">
                  <p className="text-sm mb-2">Download Our Application</p>
                  <div className="flex items-center gap-3">
                    <img
                      src="src/assets/news/google-play.jpg"
                      className="h-10"
                      alt="Google Play"
                    />
                    <img
                      src="src/assets/news/app-store.jpg"
                      className="h-10"
                      alt="App Store"
                    />
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM LINKS + COPYRIGHT */}
       <div className="border-t border-gray-200 bg-[#F1FAF7]">
  <div className="container mx-auto px-4 py-4 text-xs text-gray-600 flex items-center gap-6">
    <a href="#" className="hover:underline">Site Map</a>
    <a href="#" className="hover:underline">Privacy Policy</a>
    <a href="#" className="hover:underline">Terms and Conditions</a>
    <a href="#" className="hover:underline">FAQs</a>
  </div>
</div>

         <div className="w-full bg-[#003C32] py-3 text-center">
  <span className="text-[12px] tracking-wide text-white">
    COPYRIGHT GARNET LANEE © 2022
  </span>
</div>
    </footer>
  );
};

export default Footer;
