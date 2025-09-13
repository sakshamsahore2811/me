import React from "react";
import Loop from "../assets/loop.jpeg";
import Dawa from "../assets/dawa.png";
import Forge from "../assets/icon.jpeg";
import Ffi from "../assets/ffi.jpeg";

export default function Career() {
  const items = [
    {
      logoSrc: Loop,
      companyName: "Loop Subscriptions",
      description: (
        <>
          Driving Value, Retention & Relationships. Contributed in company growth from <strong>$3M </strong>ARR to <strong>$13M</strong> ARR managing around <strong>75+ accounts</strong> worldwide.
        </>
      ),
      website: "https://www.loopwork.co",
    },
    {
      logoSrc: Forge,
      companyName: "Forge Commerce",
      description: (
        <>
          Created an <strong>eCommerce agency</strong> specializing in retaining customers for Shopify stores. Also built{" "}
          <a className="underline text-gray-900" href="https://apps.shopify.com/eventio" target="_blank" rel="noopener noreferrer">
          <strong>
            Eventio calendar app
            </strong>
          </a>{" "}
          and{" "}
          <a className="underline text-gray-900" href="https://apps.shopify.com/cursor-chaser-pro" target="_blank" rel="noopener noreferrer">
          <strong>
            Cursor assistant guide app
            </strong>
          </a>.
        </>
      ),
      website: "https://www.forgecommerce.net",
    },
    {
      logoSrc: Dawa,
      companyName: "Dawa.AI",
      description: (
        <>
          Helped build the B2B Saas Startup MVP for managing operations for pharmacies throughout India. Using <strong>Nextjs, Reactjs, Express, SQL.</strong>
        </>
      ),
      website: "https://www.oabco.in",
    },
    {
      logoSrc: Ffi,
      companyName: "Friends For Inclusion",
      description: (
        <>
          Developed India’s first Grammar-based Text-to-Indian Sign Language (ISL) translation application, achieving <strong> 97% user understandability</strong>.
        </>
      ),
      website: "https://www.linkedin.com/company/friends-for-inclusion/",
    },
  ];

  return (
    <section className="w-full text-xs my-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="">
          <div className="text-xs font-semibold flex items-center gap-1"><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
  <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z" />
</svg>
</span><h2>Career</h2></div>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start space-x-4 p-4 transition ">
              {/* Logo Image */}
              <a href={item.website} target="_blank" rel="noopener noreferrer">
                <img
                  src={item.logoSrc}
                  alt={item.companyName}
                  className="w-64 h-20 rounded-md object-contain"
                />
              </a>

              {/* Company Details */}
              <div>
                <a href={item.website} target="_blank" rel="noopener noreferrer" className="text-sm font-medium underline hover:underline">
                  <h3 className="pb-2">{item.companyName}</h3>
                </a>
                <p className="text-gray-600 text-xs">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
