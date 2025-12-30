import { Inter } from "next/font/google";
import "./globals.css";
import { SeniorModeProvider } from "../context/SeniorModeContext";
import { AuthProvider } from "../context/AuthContext/AuthContext";
import { FleetProvider } from "../context/FleetContext";
import { BookingProvider } from "../context/BookingContext";
import LayoutWrapper from "../components/Shared/LayoutWrapper";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "NextGen Drive | Future of Car Rental",
  description: "Experience the future of mobility with NextGen Drive. Premium electric and luxury cars at your fingertips.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased min-h-screen bg-[var(--background)] text-white`}>
        <AuthProvider>
          <FleetProvider>
            <BookingProvider>
              <SeniorModeProvider>
                <LayoutWrapper>
                  {children}
                </LayoutWrapper>
              </SeniorModeProvider>
            </BookingProvider>
          </FleetProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
