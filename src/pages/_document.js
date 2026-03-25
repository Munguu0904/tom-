import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body className="bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-50 transition-colors duration-300">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
