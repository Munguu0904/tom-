import { skiils } from "@/pages/stack/skill";

export const Page3 = () => {
  return (
    <section className="bg-white dark:bg-gray-950 py-24 transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="flex justify-center mb-4">
          <span className="bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-5 py-1 rounded-xl text-sm font-medium">
            skills
          </span>
        </div>

        <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
          The skills, tools and technologies I am really good at:
        </p>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-y-12 gap-x-8">
          {skiils.map((skill, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 flex items-center justify-center">
                <img
                  src={skill.image}
                  alt={skill.label}
                  className="max-w-full max-h-full object-contain hover:scale-110 transition-transform"
                />
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 text-center font-medium">
                {skill.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
