import React from "react";
// Чиний төслүүдийн дата энд байгаа гэж үзлээ
import { projects } from "../pages/stack/projects";

interface Project {
  image: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
}

export const Page5 = () => {
  return (
    /* Секцийн дэвсгэр: Figma-ийн хамгийн гүн бараан gray-950 */
    <section className="bg-white dark:bg-gray-950 py-24 px-4 sm:px-8 transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto">
        {/* Толгой хэсэг */}
        <div className="flex flex-col items-center mb-12">
          <span className="bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-5 py-1 rounded-xl text-sm font-medium mb-4">
            Work
          </span>
          <p className="text-gray-600 dark:text-gray-400 text-center text-lg">
            Some of the noteworthy projects I have built:
          </p>
        </div>

        {/* Төслүүдийн жагсаалт */}
        <div className="flex flex-col gap-12 md:gap-24">
          {(projects as Project[]).map((project, index) => (
            <div
              key={index}
              /* Figma дээрх alternate layout: index % 2-оор зүүн, баруун талыг сольно */
              className={`flex flex-col ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } bg-white dark:bg-gray-900 rounded-2xl shadow-md dark:shadow-none overflow-hidden border border-transparent dark:border-gray-800 transition-all`}
            >
              {/* Зүүн/Баруун тал: Төслийн зураг */}
              <div className="flex-1 bg-gray-50 dark:bg-gray-800 p-8 md:p-12 flex items-center justify-center border-b md:border-b-0 md:border-r dark:border-gray-700">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto max-w-[480px] rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 object-cover"
                />
              </div>

              {/* Баруун/Зүүн тал: Төслийн тайлбар */}
              <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-6">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Технологийн тагууд */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-xl text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Линк icon (External Link) */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-950 dark:hover:text-white transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
