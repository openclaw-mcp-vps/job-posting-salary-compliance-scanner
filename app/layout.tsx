import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SalaryCheck — Job Posting Salary Compliance Scanner",
  description: "Ensure your job posts meet salary transparency laws. Instant compliance reports and auto-suggested ranges."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="15431502-1454-4e9b-b282-925017b38eda"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
