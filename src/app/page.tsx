import Line from "@/components/line/Line";
import TopBar from "@/components/line/TopBar";
import Opening from "@/components/line/Opening";
import Offer from "@/components/line/Offer";
import Demo from "@/components/line/Demo";
import Spreads from "@/components/line/Spreads";
import Clients from "@/components/line/Clients";
import Ledger from "@/components/line/Ledger";
import Contact from "@/components/line/Contact";

export default function Home() {
  return (
    <>
      <TopBar />
      <main id="main" className="page">
        <Line />
        <Opening />
        <Offer />
        <Demo />
        <Spreads />
        <Clients />
        <Ledger />
        <Contact />
      </main>
    </>
  );
}
