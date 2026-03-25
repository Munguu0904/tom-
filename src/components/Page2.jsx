import React from "react";

const Page2 = () => {
  return (
    // Figma дээрх өнгө болох gray-900-ийг dark:bg-gray-900 гэж нэмэв
    <section className="py-24 px-4 sm:px-8 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-50 transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col items-center mb-12">
          {/* Badge-ийг арай цайвар gray-800 болгов */}
          <span className="bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-300 px-5 py-1 rounded-xl text-sm font-medium">
            About me
          </span>
        </div>

        <div className="flex flex-col md:flex-row gap-12 md:gap-24 items-start">
          <div className="flex-1 w-full max-w-[584px] relative">
            {/* Чимэглэлийн өнгийг gray-700 эсвэл 800 болговол gray-900 дэвсгэр дээр илүү тодорно */}
            <div className="absolute inset-0 bg-gray-200 dark:bg-gray-900 translate-x-4 translate-y-4 -z-10 border-8 border-white dark:border-gray-900"></div>
            <img
              src="/25LP4490.jpg"
              alt="About me"
              className="w-full h-auto border-8 border-white dark:border-gray-900 shadow-xl object-cover"
            />
          </div>

          <div className="flex-1">
            <h3 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
              Curious about me? Here you have it:
            </h3>

            <div className="text-gray-600 dark:text-gray-400 space-y-4 leading-relaxed">
              <p>
                I'm a designer turned full stack developer, passionate about
                React.js and Node.js. I excel in blending technical and visual
                aspects to craft exceptional digital products, prioritizing user
                experience, precise design, and optimized code.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Page2;
