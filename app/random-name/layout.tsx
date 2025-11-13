import React from "react";

export const metadata = {
    title: "Random Name Generator | Picker",
    description: "Enter names and pick one randomly.",
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode; }>) {
    return <>{children}</>;
}

