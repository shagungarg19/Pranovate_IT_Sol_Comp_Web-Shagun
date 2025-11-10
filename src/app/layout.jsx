import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Pranovate IT Solution",
  description: "Internships and part-time jobs platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 flex flex-col min-h-screen font-sans">
        <Navbar />
        {/* mt-[navbar height] to push content below */}
        <main className="flex-grow mt-20">{children}</main>
      </body>
    </html>
  );
}
