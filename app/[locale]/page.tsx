import { useLocale } from "next-intl";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Map from "./components/Map";
import Gallery from "./components/Gallery";
import Service from "./components/Service";

export default function Home() {
  const locale = useLocale();
  return (
    <>
      {/* <Hero /> */}
      <Menu />
      <Service />
      <Gallery />
      <div>
        <div className="container">
          <div>
            <Map />
          </div>
        </div>
      </div>
    </>
  );
}
