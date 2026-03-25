import React from "react";
import { experiences } from "../pages/stack/experiences";

interface Experience {
  logo: string;
  role: string;
  date: string;
  points: string[];
}

export const Page4 = () => {
  return (
    /* 1. Секцийн дэвсгэр: Figma-ийн үндсэн бараан gray-900 */
    <section className="bg-gray-50 dark:bg-gray-900 py-24 px-4 sm:px-8 transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto">
        {/* Толгой хэсэг */}
        <div className="flex flex-col items-center mb-12">
          {/* Badge: Дэвсгэрээсээ ялгарах арай цайвар gray-800 */}
          <span className="bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-5 py-1 rounded-xl text-sm font-medium mb-4">
            Experience
          </span>
          <p className="text-gray-600 dark:text-gray-400 text-center text-lg">
            Here is a quick summary of my most recent experiences:
          </p>
        </div>

        <div className="flex flex-col gap-12 items-center">
          {(experiences as Experience[]).map((exp, index) => (
            <div
              key={index}
              /* 2. Карт: gray-900 дэвсгэр дээр gray-950 карт маш цэвэрхэн харагдана. 
                 Сүүдэр арилгаж, маш нарийн border нэмсэн. */
              className="bg-white dark:bg-gray-950 p-8 md:p-10 rounded-2xl shadow-md dark:shadow-none border border-transparent dark:border-gray-800/50 flex flex-col md:flex-row justify-between items-start gap-8 w-full max-w-[896px] transition-all"
            >
              {/* Лого хэсэг */}
              <div className="w-40 shrink-0">
                <img
                  src={exp.logo}
                  alt={`${exp.role} logo`}
                  /* Зарим лого dark mode дээр харагдахгүй бол dark:invert ашиглаарай */
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Агуулга хэсэг */}
              <div className="flex-1 order-3 md:order-2">
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-4">
                  {exp.role}
                </h3>
                <ul className="list-disc list-outside ml-5 text-gray-600 dark:text-gray-400 space-y-2">
                  {exp.points.map((point, i) => (
                    <li key={i} className="pl-2">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Огноо хэсэг */}
              <div className="order-2 md:order-3 text-gray-700 dark:text-gray-300 whitespace-nowrap pt-1 font-medium">
                {exp.date}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
