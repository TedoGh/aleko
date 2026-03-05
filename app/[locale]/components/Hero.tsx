import { urlFor } from "@/lib/sanityClient";
import Image from "next/image";

const Hero = ({ bg, title }: any) => {
  return (
    <div>
      <div
        className="hero relative"
        // style={{ backgroundImage: `url(${urlFor(bg).url()})` }}
      >
        <div className="">
          <Image
            src={urlFor(bg).url()}
            alt="Hero background"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute">
          <h1
            style={{ fontSize: "42px" }}
            className="text-center font-black text-black"
          >
            {title}
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Hero;
