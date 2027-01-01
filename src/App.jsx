import { useCallback, useEffect, useRef, useState } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { ComingSoon } from "./lib/store";
import { pageFor } from "./routes";

export default function App({ path }) {
  const { Page } = pageFor(path);
  const [toast, setToast] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);
  const comingSoon = useCallback(() => {
    clearTimeout(timer.current);
    setToast(true);
    timer.current = setTimeout(() => setToast(false), 2400);
  }, []);

  return (
    <ComingSoon value={comingSoon}>
      <div className="wb">
        <Navbar />
        <main>
          <Page />
        </main>
        <Footer />
        <p className="wb-toast" role="status" data-on={toast ? "yes" : "no"}>
          Coming soon to the Mac App Store.
        </p>
      </div>
    </ComingSoon>
  );
}
