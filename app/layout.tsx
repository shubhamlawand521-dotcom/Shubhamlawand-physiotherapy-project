
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "PhysioCare | Physiotherapy & Rehabilitation",
  description:
    "Professional physiotherapy and rehabilitation services to help you move better and live better."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
