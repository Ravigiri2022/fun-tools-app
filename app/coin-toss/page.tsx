"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { div } from "framer-motion/client";

export default function CoinToss() {
    const [side, setSide] = useState("?");

    function toss() {
        setSide(Math.random() > 0.5 ? "Heads" : "Tails");
    }

    return (
        <div className="flex h-full">
            <div className="flex-1 flex flex-col items-center justify-center p-6">
                <motion.div
                    key={side}
                    initial={{ rotateY: 0 }}
                    animate={{ rotateY: 0 }}
                    className="text-4xl font-bold w-[150px] h-[150px] rounded-full flex items-center justify-center border"
                >
                    {side}
                </motion.div>
                <button
                    onClick={toss}
                    className="mt-4 bg-black text-white px-4 py-2 rounded"
                >Toss Coin</button>
            </div>
            <div
                className="w-[300px] h-full overflow-y-auto py-6 px-2 border-l-1">
                <h1 className="text-xl font-bold">History: </h1>

            </div>
        </div>

    );
}
