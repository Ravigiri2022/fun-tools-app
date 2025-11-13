"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function RandomName() {
    const [input, setInput] = useState("");
    const [names, setNames] = useState<string[]>([]);
    const [selected, setSelected] = useState<string | null>(null);

    function pick() {
        if (names.length > 0) {
            const r = names[Math.floor(Math.random() * names.length)];
            setSelected(r);
        }
    }

    return (
        <div className="p-6 max-w-md mx-auto">
            <input
                className="border p-2 w-full rounded"
                placeholder="Add names separated by commas"
                onChange={(e) => setInput(e.target.value)}
            />
            <button
                onClick={() => setNames(input.split(",").map((n) => n.trim()))}
                className="mt-3 bg-green-500 text-white px-4 py-2 rounded"
            >Add</button>

            <button
                onClick={pick}
                className="mt-3 bg-blue-500 text-white px-4 py-2 rounded w-full"
            >Pick Name</button>

            {selected && (
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="mt-4 text-center text-xl font-bold text-purple-600"
                >
                    🎉 {selected} 🎉
                </motion.div>
            )}
        </div>
    );
}