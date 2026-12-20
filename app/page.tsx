import Blister from "@/components/Blister";
import Freelance from "@/components/Freelance";
import Leaflet from "@/components/Leaflet";
import MadeAtNojeed from "@/components/MadeAtNojeed";
import Shelf from "@/components/Shelf";
import Work from "@/components/Work";
import Fusions from "@/components/products/Fusions";
import Nabih from "@/components/products/Nabih";
import Sandwich from "@/components/products/Sandwich";
import School360 from "@/components/products/School360";
import Tabibi from "@/components/products/Tabibi";

export default function Home() {
  return (
    <>
      <a className="skip" href="#products">
        Skip to the products
      </a>
      <main>
        <Shelf />
        <div id="products">
          <MadeAtNojeed />
          <Tabibi />
          <Nabih />
          <Sandwich />
          <School360 />
          <Fusions />
        </div>
        <Freelance />
        <Work />
        <Blister />
        <Leaflet />
      </main>
    </>
  );
}
