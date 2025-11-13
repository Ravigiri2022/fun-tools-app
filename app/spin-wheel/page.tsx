"use client";
import { useState } from "react";
import { motion } from "framer-motion";

// export const metadata = {
//     title: "Spin Wheel | Random Picker",
//     description: "Spin the wheel to pick random names and tasks.",
// };

export default function SpinWheel() {
    const [angle, setAngle] = useState(0);

    function spin() {
        const newAngle = angle + Math.floor(Math.random() * 360) + 720;
        setAngle(newAngle);
    }

    return (
        <div className="flex flex-col items-center p-6">
            <motion.div
                animate={{ rotate: angle }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="w-48 h-48 rounded-full border-4 border-blue-400 flex items-center justify-center font-bold"
            >
                🎡 Spin!
            </motion.div>
            <button
                onClick={spin}
                className="mt-6 bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:shadow-lg"
            >
                Spin
            </button>
        </div>
    );
}