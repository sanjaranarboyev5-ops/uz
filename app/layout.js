import { AppProvider } from "./AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AIChatbot from "./components/AIChatbot";
import "../styles/globals.css";

export const metadata = {
  title: "UzTravel - Uzbekistan Travel & Booking",
  description: "Explore historical cities, book hotels, national restaurants, night life, and cultural attractions of Uzbekistan.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz" className="dark">
      <body className="bg-slate-950 text-slate-100 min-h-screen font-sans antialiased selection:bg-cyan-500 selection:text-white transition-colors duration-300">
        <AppProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 w-full">
              {children}
            </main>
            <Footer />
            <AIChatbot />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
