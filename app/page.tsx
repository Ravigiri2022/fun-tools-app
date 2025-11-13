"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Page() {
  const tools = [
    { href: "/spin-wheel", title: "Spin Wheel" },
    { href: "/random-name", title: "Random Name Picker" },
    { href: "/dice-roller", title: "Dice Roller" },
    { href: "/coin-toss", title: "Coin Toss" }
  ];

  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-4 text-center">Fun Tools</h1>
      <p className="text-center mb-6 text-gray-600">Smooth mini-tools — fast, simple, no login.</p>
      <div className="grid grid-cols-2 gap-4">
        {tools.map((tool, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link
              className="block bg-white p-4 rounded-xl shadow hover:shadow-lg text-center font-medium"
              href={tool.href}
            >
              {tool.title}
            </Link>
          </motion.div>
        ))}
      </div>
    </main>
  );
}