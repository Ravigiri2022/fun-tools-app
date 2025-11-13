import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import NavBar from "./components/nav_bar";


export const metadata: Metadata = {
  title: "Fun Tools — Random Generators & Games",
  description: "Free online spin wheel, random name picker, dice roller & mini games.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen font-sans">
        <nav className="border-b-1 h-[7vh]">
          <NavBar />
        </nav>
        <div className="flex w-screen h-[83vh]">
          <aside className="flex-1 border-r-1">
            pop
          </aside>
          <section className="w-[77%]">
            {children}
          </section>
        </div>
        <footer className="border h-[10vh]">
          pop
        </footer>
      </body>

    </html >
  );
}
