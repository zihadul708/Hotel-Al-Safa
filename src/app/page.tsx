import { getHeroSlides } from "@/lib/hero-slides-store";
import HomeClient, { RoomTypeData } from "@/components/home-client";

export type { RoomTypeData };

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const initialSlides = await getHeroSlides();
  return <HomeClient initialSlides={initialSlides} />;
}
