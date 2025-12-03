// src/components/reviews/CustomerReviews.jsx
import React from "react";

/**
 * CustomerReviews.jsx
 * Static customer reviews section styled with Tailwind.
 *
 * Place a small Google logo at: /assets/icons/google-logo.png (or change the path).
 *
 * Usage: <CustomerReviews />
 */

const REVIEWS = [
  {
    id: 1,
    name: "Himesh",
    date: "May 25, 2022",
    text:
      "Talk about a range of elements, including customer service. Be detailed, specific, and honest. Leave out links and personal information.",
    rating: 4,
  },
  {
    id: 2,
    name: "Himesh",
    date: "May 25, 2022",
    text:
      "Talk about a range of elements, including customer service. Be detailed, specific, and honest. Leave out links and personal information.",
    rating: 4,
  },
  {
    id: 3,
    name: "Himesh",
    date: "May 25, 2022",
    text:
      "Talk about a range of elements, including customer service. Be detailed, specific, and honest. Leave out links and personal information.",
    rating: 4,
  },
];

const Star = ({ filled = false }) => (
  <svg
    className={`h-4 w-4 ${filled ? "text-emerald-500" : "text-gray-300"}`}
    viewBox="0 0 20 20"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth={1}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M10 1.5l2.59 5.25L18 7.2l-4.25 3.9L15.18 17 10 14.1 4.82 17l1.43-5.9L2 7.2l5.41-.45L10 1.5z" />
  </svg>
);

const QuoteMark = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="opacity-70">
    <path d="M7.17 6A4.001 4.001 0 003 10.83V12a4 4 0 004 4h.5" stroke="#9DE6D6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M17.17 6A4.001 4.001 0 0013 10.83V12a4 4 0 004 4h.5" stroke="#9DE6D6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CustomerReviews = () => {
  return (
    <section className="w-full bg-white py-12 md:py-20">
      {/* Heading */}
      <div className="container mx-auto px-4 text-center mb-8 md:mb-12">
        <div className="flex items-center justify-center gap-6">
          <div className="h-[1px] w-16 bg-emerald-200" />
          <div>
            <div className="text-sm font-semibold text-gray-800">CUSTOMER REVIEWS</div>
            <div className="text-xs text-emerald-500 uppercase mt-1">Know about what others think</div>
          </div>
          <div className="h-[1px] w-16 bg-emerald-200" />
        </div>
      </div>

      {/* Reviews row */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {REVIEWS.map((r) => (
            <div key={r.id} className="relative bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              {/* left notch (small diamond) - creates that speech-tail look */}
              <div className="absolute -left-3 top-8">
                <div className="w-6 h-6 bg-[#eef9f6] border border-emerald-100 transform rotate-45 rounded-sm shadow-sm" />
              </div>

              {/* top row: name + date + quote mark */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm font-semibold text-gray-800">{r.name}</div>
                  <div className="text-xs text-gray-400 mt-1">{r.date}</div>
                </div>

                <div className="opacity-90">
                  {/* quote mark */}
                  <QuoteMark />
                </div>
              </div>

              {/* review text */}
              <div className="mt-4 text-sm text-gray-600 leading-relaxed">
                {r.text}
              </div>

              {/* footer row: google logo + stars */}
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {/* small google logo — put a file at /assets/icons/google-logo.png or replace with svg */}
                  <img src="src/assets/google1.png" alt="google" className="h-5 w-auto opacity-90" />
                </div>

                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => <Star key={i} filled={i <= r.rating} />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
