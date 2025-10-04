import React from "react";
import ss1 from '../assets/ss1.png'
import ss2 from '../assets/ss2.png'

const writings = [
  {
    id: 1,
    title: "How I built my own B2B SaaS app in 2 weeks",
    description:
      "A comprehensive guide on my journey creating a full stack app in Shopify App Store and acquiring paying users.",
    image: ss2 ,
    src:'https://medium.com/@sakshamsahore/how-i-built-and-launched-a-b2b-saas-product-for-ecommerce-stores-successfully-fa33c5b0acc9'
  },
  {
    id: 2,
    title: "Why you shouldn't run a Shopify store in India",
    description:
      "I've been working around Shopify for about 2 years now, this is my take on why there are such less Shopify stores from India.",
    image: ss1,
    src:'https://medium.com/@sakshamsahore/why-operating-a-shopify-store-in-india-is-a-fools-errand-0f81b61362be'
  },
];

const WritingSection = () => {
  return (

    <section className="w-full text-xs my-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-md mb-6 flex items-center gap-1"><div><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4">
  <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
</svg>
</div><div className="text-sm font-medium">Writing</div></div>
      <p className="mb-8 text-md text-gray-500">
        I write regularly about <strong>tech, ecommerce and philosophy</strong> on medium and X.{" "}Feel free to contribute or contact for collaboration.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {writings.map((item) => (
          <div
            key={item.id}
            className="flex items-start space-x-4 bg-white p-4 rounded-lg"
          >
         
            <img
              src={item.image}
              className="w-16 h-16 object-cover rounded-md"
            />
            <div>
            <a href={item.src} target="_blank">
              <p className="font-semibold underline text-sm font-medium">{item.title}</p>
              </a>
              <p className="text-gray-600">{item.description}</p>
            </div>
           
          </div>
        ))}
      </div>
    </div>
    </section>
  );
};

export default WritingSection;
