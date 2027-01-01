import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { pageFor } from "./routes";

export default function App({ path }) {
  const { Page } = pageFor(path);
  return (
    <div className="cs">
      <Navbar />
      <main>
        <Page />
      </main>
      <Footer />
    </div>
  );
}
