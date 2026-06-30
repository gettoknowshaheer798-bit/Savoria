import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import MenuTeaser from "@/components/MenuTeaser";
import Ambiance from "@/components/Ambiance";
import Reservation from "@/components/Reservation";

export default function Home() {
  return (
    <main>
      <Hero />
      <Philosophy />
      <MenuTeaser />
      <Ambiance />
      <Reservation />
    </main>
  );
}
