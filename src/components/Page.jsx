export const Page = () => {
  return (
    <div className="w-full bg-white dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 py-16 sm:px-8">
        <div className="flex flex-col-reverse md:flex-row-reverse justify-between items-center gap-12">
          <div className="relative w-full max-w-[400px] flex justify-center">
            <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800 translate-x-4 translate-y-4 -z-10 border-8 border-white dark:border-gray-950"></div>
            <img
              src="/25LP4490.jpg"
              alt="Profile"
              className="w-full h-auto object-cover border-8 border-white dark:border-gray-950 shadow-sm"
            />
          </div>

          <div className="flex-1 max-w-[768px]">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-2">
              Hi, I'm Munguu 👋
            </h1>

            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8">
              I specialize in full stack development, particularly with React.js
              and Node.js. My main goal is to create exceptional digital
              experiences that are fast, visually appealing, and accessible to
              everyone. With over 7 years of experience in web development, I
              continue to find joy in crafting innovative solutions and designs.
            </p>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <img src="/icon1.png" className="w-6 h-6" alt="location" />
                <span>Ulaanbaatar, Mongolia</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Available for new projects</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
