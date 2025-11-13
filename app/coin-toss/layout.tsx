import React from "react";

export const metadata = {
    title: "Toss The Coin | Picker",
    description: "Toss the coin",
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode; }>) {
    return <>{children}</>;
}

