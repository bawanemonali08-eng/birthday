import { Backdrop, ConfettiLayer, Gate, Petals } from "./components/Effects";
import { SideNav, TopBar } from "./components/Nav";
import Hero from "./sections/Hero";
import Blessing from "./sections/Blessing";
import Memories from "./sections/Memories";
import Cake from "./sections/Cake";
import DateScene from "./sections/DateScene";
import Programme from "./sections/Programme";
import Venue from "./sections/Venue";
import Rsvp from "./sections/Rsvp";
import Finale from "./sections/Finale";

export default function App() {
  return (
    <>
      <Backdrop />
      <Gate />
      <Petals />
      <ConfettiLayer />
      <TopBar />
      <SideNav />
      <main className="relative z-[2]">
        <Hero />
        <Blessing />
        <Memories />
        <Cake />
        <DateScene />
        <Programme />
        <Venue />
        <Rsvp />
        <Finale />
      </main>
    </>
  );
}
