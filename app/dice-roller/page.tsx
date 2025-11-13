"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { div } from "framer-motion/client";
import { useRef, useEffect } from "react";


const diceFaces = ["\u2680", "\u2681", "\u2682", "\u2683", "\u2684", "\u2685"];

export default function DiceRollerSimple() {
    const [numDice, setNumDice] = useState(1);
    const [diceValues, setDiceValues] = useState<number[]>([1]);
    const [rolling, setRolling] = useState(false);
    const [totalData, setTotalData] = useState<[number[], number][]>([]);
    const [flag, setFlag] = useState(false);
    const historyRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (historyRef.current) {
            historyRef.current.scrollTop = historyRef.current.scrollHeight;
        }
    }, [totalData]); // run every time new result is added

    const rollDice = () => {
        if (flag) {
            setTotalData(prev => [...prev, [diceValues, total]]);
        } else {
            setFlag(!flag);
        }

        setRolling(true);
        let rollCount = 0;

        const rollInterval = setInterval(() => {
            const temp = Array.from({ length: numDice }, () => Math.ceil(Math.random() * 6));
            setDiceValues(temp);
            rollCount++;
            if (rollCount >= 10) { // Number of "switches" for animation
                clearInterval(rollInterval);

                // Set final dice values
                const finalResults = Array.from({ length: numDice }, () => Math.ceil(Math.random() * 6));
                setDiceValues(finalResults);
                setRolling(false);
            }
        }, 100);
    };

    const total = diceValues.reduce((a, b) => a + b, 0);



    return (
        <div className="flex h-[100%]">

            <div className="flex-1 flex flex-col items-center justify-center p-6">
                {/* Number of dice selection */}
                <h1 className="text-5xl font-semibold mb-5">Dice Roller</h1>

                <div className="mb-4 flex items-center gap-2">
                    <label className="font-medium">Number of Dice:</label>
                    <select
                        value={numDice}
                        onChange={(e) => {
                            const n = parseInt(e.target.value);
                            setNumDice(n);
                            setDiceValues(Array(n).fill(1)); // reset dice to 1
                            setFlag(false);
                        }}
                        className="border p-1 rounded bg-transparent"
                    >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                            <option key={n} value={n}>
                                {n}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Dice display */}
                <div className="flex flex-wrap justify-center gap-3 max-w-[200px] mx-auto">
                    {diceValues.map((value, i) => (
                        <motion.div
                            key={i}
                            className="text-7xl w-[50px] flex justify-center select-none"
                            initial={{ scale: 1 }}
                            animate={rolling ? { scale: 1.1 } : {}}
                            transition={{ duration: 0.2, ease: 'linear' }}
                        >
                            {diceFaces[value - 1]}
                        </motion.div>
                    ))}
                </div>


                {/* Roll button */}
                <button
                    onClick={rollDice}
                    disabled={rolling}
                    className={`mt-2 px-6 py-2 rounded font-medium ${rolling ? "bg-gray-400 cursor-not-allowed" : "bg-black text-white hover:bg-gray-800"
                        }`}
                >
                    {rolling ? "Rolling..." : "Roll Dice"}
                </button>

                {/* Total */}

                <div className="mt-4 text-xl font-semibold flex gap-15">
                    <p>Total: {rolling ? "-" : total}</p><p>Taps: {totalData.length}</p>
                </div>
            </div >
            <div ref={historyRef}
                className="w-[300px] h-full overflow-y-auto py-6 px-2 border-l-1">
                <h1 className="text-xl font-bold">History: </h1>
                {totalData.map(([values, total], i) => {
                    return (
                        <div key={i} className="flex items-center justify-between rounded-lg shadow-sm py-1 px-3 gap-3 mt-1">
                            {i + 1}.{values.map((value, i) => {
                                return (
                                    <span key={i} className="select-none leading-none text-3xl">
                                        {diceFaces[value - 1]}
                                    </span>
                                )
                            })} <span className="text-xl overflow-x-scroll">:{total}</span>
                        </div>
                    );
                })}

            </div>
        </div>

    );
}
