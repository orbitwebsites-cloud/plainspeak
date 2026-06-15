import "./globals.css";

export const metadata = {
  title: "PlainSpeak — find help, made clear",
  description:
    "Describe what you're going through in your own words. PlainSpeak turns it into clear next steps and points you to real support in New Jersey.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
