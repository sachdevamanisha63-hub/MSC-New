import "@/styles/globals.css";
import type { AppProps } from "next/app";
import "../../public/assets/css/main.css";
import "../../public/assets/css/themes/_index.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from "@/layout/TopBar/Header";
import Footer from "@/layout/Footer/footer";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Header />
      <Component {...pageProps} />
      <Footer />
    </>
  );
}
