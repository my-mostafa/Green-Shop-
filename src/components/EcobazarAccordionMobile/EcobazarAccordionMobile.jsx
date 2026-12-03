import React, { useState } from 'react';

const EcobazarAccordionMobile = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [isTextExpanded, setIsTextExpanded] = useState(false);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const accordionItems = [
    {
      title: 'Shop by Category',
      content:
        'Explore our wide range of fresh, organic fruits, vegetables, and pantry staples. We source directly from local organic farms to ensure the highest quality.',
    },
    {
      title: 'Customer Services',
      content:
        'We offer fast, eco-friendly delivery, easy returns, and 24/7 customer support to help you with all your organic grocery needs.',
    },
    {
      title: 'Buying Guide',
      content:
        'Learn how to select the best seasonal produce and store your fruits and vegetables to maximize their freshness and nutritional value.',
    },
    {
      title: 'Business Partnerships',
      content:
        'Partner with Ecobazar for wholesale organic supplies, corporate wellness programs, and sustainable catering options for your business.',
    },
  ];

  const fullText = (
    <div className="space-y-4 text-justify">
      <h1 className="text-sm font-bold text-gray-800 mb-2">
        Ecobazar: The Largest Online Organic Grocery Store
      </h1>

      <p>
        Ecobazar has become the first choice for many health-conscious buyers over the years. As the largest and most trusted online organic store, it is recognized as the most prominent marketplace for fresh produce. This online store not only offers the widest variety of products across different categories but also defines a new standard in online grocery shopping with unparalleled service, fast delivery, authenticity guarantees, and professional support. With years of experience and customer trust, it is considered the most complete and best option for online shopping.
      </p>

      <h2 className="text-xs font-bold text-gray-800 mt-4 mb-2">
        Why Choose Ecobazar?
      </h2>
      <p>
        One of the key features of shopping from Ecobazar is the unparalleled variety of products. This online store offers a wide range of goods in different categories, including fresh fruits and vegetables, dairy and eggs, pantry staples, healthy snacks, beverages, beauty and health products, and many more. For example, if you are looking for fresh organic apples or seasonal berries, Ecobazar provides you with a collection of the best products from trusted local farms. For those interested in healthy living, this online store offers various nuts, dried fruits, and organic supplements for online purchase. Ecobazar is an endless destination for easy, fast, and secure shopping.
      </p>

      <h3 className="text-xs font-bold text-gray-800 mt-3 mb-1">
        Fast and Eco-Friendly Delivery
      </h3>
      <p>
        One of the most important concerns of online shoppers is the delivery time. To solve this issue, Ecobazar has considered various delivery options so users can choose the appropriate method based on their needs. For example, same-day delivery is one of the fast shopping methods of this online store. These features allow buyers to receive their orders in the shortest possible time. Additionally, if the purchased item does not satisfy the customer for any reason, Ecobazar offers a return guarantee. This feature has led to greater customer trust in online shopping from Ecobazar.
      </p>

      <h3 className="text-xs font-bold text-gray-800 mt-3 mb-1">
        Special Discounts and Seasonal Harvests
      </h3>
      <p>
        Ecobazar regularly holds special festivals and discounts that provide customers with the opportunity to buy high-quality goods at reasonable prices. These discounts during special occasions such as Black Friday, Mother's Day gifts, Father's Day gifts, Yalda Night, and summer and winter seasonal festivals attract many buyers. During these festivals, Ecobazar offers great discounts on various products, including fresh produce, organic meats, and even corporate gift packages. You can purchase your favorite organic items with special discounts and benefit from reasonable prices. Ecobazar, beyond an online store, has been a secure shopping experience among various users.
      </p>

      <h2 className="text-xs font-bold text-gray-800 mt-4 mb-2">
        Explore Our Wide Range of Products
      </h2>
      <p>
        Ecobazar has diverse products in different groups that are very easy and fast to purchase. For example, if you are looking for organic skincare products or herbal teas, you can find different models and various brands in this store.
      </p>

      <h3 className="text-xs font-bold text-gray-800 mt-3 mb-1">
        Fresh Fruits and Vegetables
      </h3>
      <p>
        Ecobazar offers a variety of fresh, organic fruits and vegetables from local and international farms. In addition to produce, Ecobazar provides a range of related products such as organic fertilizers, gardening tools, and eco-friendly storage bags. With the ability to compare products, read user reviews, and access the latest seasonal items, Ecobazar has become one of the main destinations for online shopping in the fresh produce sector. For decades, Ecobazar has consistently been the first choice for buying organic vegetables and seasonal fruits.
      </p>

      <h3 className="text-xs font-bold text-gray-800 mt-3 mb-1">
        Organic Pantry Staples
      </h3>
      <p>
        Pantry staples at Ecobazar are a unique collection of essential products that help those interested in cooking and healthy eating expand their culinary world. From organic grains, rice, and pasta to cold-pressed oils, natural sweeteners, and exotic spices, it covers all the needs of health-conscious individuals. Also, with a collection of organic flour, baking essentials, and sustainable packaging, it gives you the opportunity to nurture your creativity in the best possible way. Every year, Ecobazar also holds its virtual organic food festival so that those who cannot attend in person can visit and buy online.
      </p>

      <h3 className="text-xs font-bold text-gray-800 mt-3 mb-1">
        Dairy, Eggs, and Plant-Based Alternatives
      </h3>
      <p>
        In the dairy and alternatives category, Ecobazar provides users with a collection of the best and most popular local and international brands. Various products such as organic milk, free-range eggs, artisan cheeses, and plant-based milks (like almond and oat milk) are available at Ecobazar to suit every taste and need. In addition, you can find skincare and hair care products like organic shampoos, anti-aging creams, and face masks in this store and do your online shopping easily. Ecobazar, the largest and most trusted online store for organic dairy in the country, is where variety, quality, and trust in shopping come together.
      </p>

      <h3 className="text-xs font-bold text-gray-800 mt-3 mb-1">
        Healthy Snacks and Beverages
      </h3>
      <p>
        As the largest online store, Ecobazar is one of the best options for buying healthy snacks and beverages online. You can buy organic herbal teas, cold-pressed juices, and natural sweeteners from Ecobazar with the best prices. This store has provided a collection of the best brands of healthy snacks, making the choice very easy for customers. You can also buy organic coffee, premium matcha, and even gift sets from this store in the easiest way.
      </p>

      <h3 className="text-xs font-bold text-gray-800 mt-3 mb-1">
        Vitamins and Supplements
      </h3>
      <p>
        This section includes all essential needs for health care, wellness, and convenience. From personal care and hygiene products like organic soaps, natural toothpaste, bamboo toothbrushes, and eco-friendly towels to special products like essential oils and herbal supplements, all are available in this collection. Also, for more convenience, a variety of eco-friendly clothing and shoes, from organic cotton t-shirts to sustainable sneakers and backpacks, are available online for you.
      </p>

      <h3 className="text-xs font-bold text-gray-800 mt-3 mb-1">
        Eco-Friendly Home Essentials
      </h3>
      <p>
        In the home essentials category, Ecobazar offers a variety of products designed for the comfort and beauty of your home and kitchen. These include biodegradable cleaning supplies, reusable food wraps, bamboo kitchenware, and decorative items, all produced from high-quality, sustainable materials. You can buy organic cotton bedding, energy-efficient appliances, and many other eco-friendly home products from Ecobazar.
      </p>

      <p>
        Organic bedding is one of the most popular home products at Ecobazar. These items are made from organic materials in various designs and colors that harmonize with any decor. Also, high-quality organic mattresses with the latest designs are available at Ecobazar. Moreover, if you are looking for sustainable home decor or other decorative items, this store offers you the best choices.
      </p>

      <h3 className="text-xs font-bold text-gray-800 mt-3 mb-1">
        Organic Baby and Kids
      </h3>
      <p>
        In the baby and kids category, you can find all the essential products for the care, hygiene, entertainment, and comfort of children from birth to childhood. From baby hygiene and bath items like organic diapers, wet wipes, baby shampoo, towels, and baby bathtubs to special products like organic baby food and formula, all are available in this collection. Also, for more convenience, a variety of organic baby and kids clothing and shoes, from organic cotton onesies to sustainable kids' shoes, are available online.
      </p>
      <p>
        Children need special entertainment, so Ecobazar offers a complete collection of eco-friendly toys, including wooden puzzles, sustainable building blocks, organic plush toys, and educational figures.
      </p>

      <h3 className="text-xs font-bold text-gray-800 mt-3 mb-1">
        Local Farm Products
      </h3>
      <p>
        In this section of Ecobazar, from organic rice, cold-pressed oils, natural honey, traditional halva, and sesame to homemade cakes and pastries, traditional fruit leathers, and local jams, authentic and high-quality products are offered. Also, various traditional dairy products, local butter, organic dates, and traditional nuts along with organic grains and legumes, organic spices, and seasonings such as organic saffron and barberry are other options in this category. For those interested in traditional decor, products such as handmade lamps, traditional statues, organic vases, and traditional paintings, as well as handmade kitchenware, are available to turn your home into a warm and authentic environment.
      </p>

      <h3 className="text-xs font-bold text-gray-800 mt-3 mb-1">
        Curated Gift Baskets
      </h3>
      <p>
        Gift baskets are a great way to give gifts to your loved ones, and at Ecobazar, there are various types of them for different occasions. You can buy physical Ecobazar gift baskets generally or based on specific occasions such as birthdays or anniversaries. Also, custom gift baskets based on price allow you to choose a suitable gift for your budget. In addition to physical baskets, electronic gift cards are also available for those looking for a quick and easy option.
      </p>

      <p>
        In conclusion, shopping from Ecobazar is one of the best choices for online shoppers due to the high variety of products, fast delivery services, special discounts, and the ability to buy various organic products from trusted brands online. With Ecobazar's services, you will experience a secure, fast, and convenient shopping experience.
      </p>
    </div>
  );

  return (
    <div className="w-full mb-20 max-w-3xl mx-auto p-4 bg-white rounded-lg font-sans relative">
      {/* دکمه بازگشت به بالا */}
      <div className="flex justify-center mb-4">
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-500 rounded-full text-xs font-medium transition-colors focus:outline-none"
        >
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 15l7-7 7 7"
            />
          </svg>
          Back to Top
        </button>
      </div>

      {/* بخش آکاردئون */}
      <div>
        {accordionItems.map((item, index) => (
          <div key={index} className="border-b border-gray-200 last:border-b-0">
            <button
              className="w-full flex justify-between items-center py-4 text-left focus:outline-none group"
              onClick={() => toggleAccordion(index)}
              aria-expanded={openIndex === index}
            >
              <span className="text-base font-semibold text-gray-800 group-hover:text-green-600 transition-colors">
                {item.title}
              </span>

              <svg
                className={`w-5 h-5 text-gray-500 transform transition-transform duration-300 ease-in-out ${
                  openIndex === index ? 'rotate-180 text-green-600' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openIndex === index
                  ? 'max-h-40 opacity-100 pb-4'
                  : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-sm text-gray-500 leading-relaxed">
                {item.content}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* بخش متن‌های سئو و توضیحات پایین */}
      <div className="mt-4 border-t border-gray-300 pt-4">
        <div
          className={`text-xs text-gray-500 leading-relaxed transition-all duration-300 ${
            isTextExpanded ? '' : 'line-clamp-3'
          }`}
        >
          {fullText}
        </div>

        <div className="flex justify-end mt-4">
          <button
            onClick={() => setIsTextExpanded(!isTextExpanded)}
            className="flex items-center gap-1 px-3 py-1.5 bg-green-100 hover:bg-green-200 text-green-800 rounded text-xs font-bold transition-colors focus:outline-none"
          >
            {isTextExpanded ? 'Read Less' : 'Read More'}
            <svg
              className={`w-3 h-3 transform transition-transform duration-300 ${
                isTextExpanded ? 'rotate-90' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EcobazarAccordionMobile;
