import Banner from "@/components/Banner/Banner";
import Footer from "@/components/Footer/Footer";
import Message from "@/components/Message/Message";
import Overview from "@/components/Overview/Overview";
import Reason from "@/components/Reason/Reason";
import SuccessStory from "@/components/SuccessStory/SuccessStory";
import Vision from "@/components/Vision/Vision";
import NavBar from "@/shared/NavBar/NavBar";

export default function Home() {
  return (
    <>
      {/* -- header start -- */}
      <header className="relative" id="top">
        <NavBar />
        <Banner />
      </header>

      {/* -- vision start -- */}
      <Vision />

      {/* -- message start -- */}
      <Message />

      {/* -- overview start -- */}
      <Overview />

      {/* -- reason start -- */}
      <Reason />

      {/* -- success story start -- */}
      <SuccessStory />

      {/* -- footer start -- */}
      <Footer />
    </>
  );
}
