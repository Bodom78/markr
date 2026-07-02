import { Roboto, DM_Mono } from "next/font/google";
import "@/styles/globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-roboto",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-mono",
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${roboto.variable} ${dmMono.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
