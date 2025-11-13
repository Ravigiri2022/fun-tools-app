import React from "react";

export const metadata = {
    title: "Spin Wheel | Random Picker",
    description: "Spin the wheel to pick random names and tasks.",
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode; }>) {
    return <>{children}</>;
}

