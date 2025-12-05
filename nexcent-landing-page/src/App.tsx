import "./App.css";
import AchievementSection from "./components/sections/achievments-section";
import CalendarSection from "./components/sections/calendar-section";
import ClientSection from "./components/sections/clients-section";
import CommunitySection from "./components/sections/community-section";
import HeroSection from "./components/sections/hero-section";
import UnlockSection from "./components/sections/unlock-section";
import Navbar from "./components/shares/navbar";
import Footer from "./components/shares/footer";
import BannerSection from "./components/shares/footer/banner";
import CustomerSection from "./components/sections/customer-section";
import CommunityUpdateSection from "./components/sections/comunity-updates-section";

function App() {
  return (
    <main>
      <header>
        <Navbar />
      </header>
      <div className="home space-y-10">
        <HeroSection />
        <ClientSection />
        <CommunitySection />
      </div>
      <div className="body mt-[42px] space-y-12">
        <UnlockSection />
        <AchievementSection />
        <CalendarSection />
        <CustomerSection />
        <CommunityUpdateSection />
      </div>
      <BannerSection />
      <Footer />
    </main>
  );
}

export default App;
