import React, { useState } from "react";
import { Mail, Phone, Copy, Github, Twitter, Figma, Check } from "lucide-react";

export const Footer = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    // 1. Дэвсгэр өнгө: Figma-ийн gray-950
    <footer className="bg-white dark:bg-gray-950 py-24 px-4 sm:px-8 transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto flex flex-col items-center text-center">
        {/* Badge: Gray-800 дэвсгэртэй */}
        <span className="bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-5 py-1 rounded-xl text-sm font-medium mb-4">
          Get in touch
        </span>

        {/* Text */}
        <p className="text-gray-600 dark:text-gray-400 text-xl max-w-[576px] mb-12 leading-relaxed">
          What’s next? Feel free to reach out to me if you're looking for a
          developer, have a query, or simply want to connect.
        </p>

        {/* Contact Info */}
        <div className="flex flex-col items-center gap-4 mb-12">
          {/* Email */}
          <div className="flex items-center gap-3 sm:gap-5 group">
            <Mail className="w-6 h-6 sm:w-8 sm:h-8 text-gray-600 dark:text-gray-400" />
            <h2 className="text-xl sm:text-4xl font-bold text-gray-900 dark:text-gray-50 tracking-tight">
              tom@pinecone.mn
            </h2>
            <button
              onClick={() => copyToClipboard("tom@pinecone.mn", "email")}
              className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors p-2"
            >
              {copiedEmail ? (
                <Check className="w-6 h-6 sm:w-8 sm:h-8 text-green-500" />
              ) : (
                <Copy className="w-6 h-6 sm:w-8 sm:h-8" />
              )}
            </button>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3 sm:gap-5 group">
            <Phone className="w-6 h-6 sm:w-8 sm:h-8 text-gray-600 dark:text-gray-400" />
            <h2 className="text-xl sm:text-4xl font-bold text-gray-900 dark:text-gray-50 tracking-tight">
              +976 88112233
            </h2>
            <button
              onClick={() => copyToClipboard("+976 88112233", "phone")}
              className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors p-2"
            >
              {copiedPhone ? (
                <Check className="w-6 h-6 sm:w-8 sm:h-8 text-green-500" />
              ) : (
                <Copy className="w-6 h-6 sm:w-8 sm:h-8" />
              )}
            </button>
          </div>
        </div>

        {/* Socials */}
        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-600 dark:text-gray-400 mb-2">
            You may also find me on these platforms!
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="#"
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Twitter className="w-6 h-6" />
            </a>
            <a
              href="#"
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Figma className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright Bar: Хамгийн доорх нарийн хэсэг */}
      <div className="w-full bg-gray-50 dark:bg-gray-900 py-6 mt-24 border-t border-gray-100 dark:border-gray-800 flex justify-center items-center gap-2 text-gray-600 dark:text-gray-400 text-sm transition-colors">
        <span>2026 | Greetings with ❤️ from Ulaanbaatar</span>
      </div>
    </footer>
  );
};
