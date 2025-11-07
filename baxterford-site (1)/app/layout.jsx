export const metadata = {
  title: "Baxterford IT – Extern IT-strateg & systempartner",
  description: "Hållbara IT-lösningar för företag, skolor, kliniker och projektteam.",
};

import "../styles/globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="sv">
      <body>{children}</body>
    </html>
  );
}
