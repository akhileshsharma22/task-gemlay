import React from "react";

const mediaItems = [
  {
    id: 1,
    logo: "src/assets/news/business.jpg",
    text: "Ratan Tata-backed BlueStone valuation tops $410Mn latest round."
  },
  {
    id: 2,
    logo: "src/assets/news/economic.jpg",
    text: "Ratan Tata-backed BlueStone valuation tops $410Mn latest round."
  },
  {
    id: 3,
    logo: "src/assets/news/india-today.jpg",
    text: "Ratan Tata-backed BlueStone valuation tops $410Mn latest round."
  },
  {
    id: 4,
    logo: "src/assets/news/business.jpg",
    text: "Ratan Tata-backed BlueStone valuation tops $410Mn latest round."
  }
];

const bulletPoints = [
  "Buy Gold Jewellery Online in India",
  "Variety of options",
  "Pay as per your convenience",
  "Customize as you like",
  "Crowd-free Buying Diamond Jewellery Online in India"
];

const InfoSection = () => {
  return (
    <section className="w-full bg-white pt-16">
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-6">
            <div className="h-[1px] w-16 bg-emerald-200"></div>
            <div>
              <div className="text-sm font-semibold tracking-wide text-gray-700">
                STAY UPDATE WITH US
              </div>
              <div className="text-xs text-emerald-500 uppercase mt-1">
                Know about what others think
              </div>
            </div>
            <div className="h-[1px] w-16 bg-emerald-200"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          {mediaItems.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-emerald-100 p-6 bg-gradient-to-b from-white to-[#f8fdfb]"
            >
              <div className="flex justify-center mb-6">
                <img src={item.logo} alt="media" className="h-10 object-contain" />
              </div>
              <p className="text-xs text-gray-600 text-center leading-relaxed mb-6">
                {item.text}
              </p>

              <div className="text-center">
                <button className="px-4 py-2 text-xs font-medium rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition">
                  READ MORE
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mb-16">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm border border-emerald-100 rounded-full text-emerald-600 hover:bg-emerald-50"
          >
            DISCOVER ALL
            <svg className="h-4 w-4" fill="none" stroke="currentColor">
              <path
                d="M5 12h14M13 5l7 7-7 7"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>

      <div className="w-full bg-gradient-to-b from-[#fff8f0] to-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6">
            <div className="text-sm font-semibold tracking-wide text-gray-700">
              SIGN UP TO BE A GARNET LANEE INSIDER
            </div>
            <div className="text-xs text-gray-500 mt-2">
              Get Promotions, inspirations and latest news directly in your inbox
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full md:w-1/3 px-4 py-3 rounded-full border border-gray-200 focus:ring-1 focus:ring-emerald-400 outline-none"
            />
            <button className="px-6 py-3 rounded-full bg-emerald-700 text-white text-sm font-medium hover:brightness-105">
              SUBMIT
            </button>
          </div>

          <div className="flex items-center justify-center gap-10 mt-6 text-sm text-gray-600">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="gender" className="accent-emerald-600" />
              Female
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="gender" className="accent-emerald-600" />
              Male
            </label>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <ul className="space-y-3">
            {bulletPoints.map((bp, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="text-emerald-600 mt-1">▸</span>
                {bp}
              </li>
            ))}
          </ul>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Buy Gold Jewellery Online in India
            </h3>

            <p className="text-sm text-gray-600 leading-7 mb-4">
              Buying Jewellery Online in India is becoming common these days. Though many
              people are still sceptical of doing so. Yet, the trend of shopping online for
              anything and everything is surging exponentially. Garnet Lanee is one among
              the many reputed brands that deliver all kinds of diamond and gold jewellery
              direct to your home – Rings, Necklaces, Bracelets, Pendants, et al.
            </p>

            <p className="text-sm text-gray-600 leading-7">
              History tells the folktales of the importance of jewellery in India. Running
              down through decades, trends and styles may have changed, but emotions
              attached emanates elite affection and care.
            </p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default InfoSection;
