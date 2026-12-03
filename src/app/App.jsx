import React from "react";
import SmoothScroll from "../components/SmoothScroll";
import Footer from "../components/header_footer/Footer";
import Portfolio from "../features/pages/Portfolio";
import Header from "../components/header_FOOTER/Header";

function App() {
  return (
    <SmoothScroll>
      <div className="min-h-screen w-full bg-[#EDF1F7] text-slate-900 overflow-x-clip flex flex-col">
        <Header />
        <div className="flex-1 w-full">
          <Portfolio />
        </div>
        <Footer />
      </div>
    </SmoothScroll>
  );
}

export default App;