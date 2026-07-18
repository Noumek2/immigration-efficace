import { useState } from "react";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import APropos from "./pages/APropos";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [currentPage, setCurrentPage] = useState("accueil");

  const renderPage = () => {
    switch (currentPage) {
      case "accueil": return <Accueil setPage={setCurrentPage} />;
      case "apropos": return <APropos />;
      case "services": return <Services setPage={setCurrentPage} />;
      case "contact": return <Contact />;
      default: return <Accueil setPage={setCurrentPage} />;
    }
  };

  return (
    <div>
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />
      <main>{renderPage()}</main>
      <Footer setPage={setCurrentPage} />
    </div>
  );
}
