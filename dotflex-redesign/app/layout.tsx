import React from "react";
import "../src/index.css";

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="min-h-full flex flex-col bg-black text-white">
      {children}
    </div>
  );
}
