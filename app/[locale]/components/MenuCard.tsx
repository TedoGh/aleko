import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import fish from "../../assets/image/fish.jpg";
import { urlFor } from "@/lib/sanityClient";

type MenuCardProps = {
  title: string;
  image: any;
};

export function MenuCard({ title, image }: MenuCardProps) {
  return (
    <Card className="overflow-hidden rounded-2xl border-none shadow-lg py-0">
      <CardContent className="p-0">
        {/* Image */}
        <div className="">
          <Image
            src={urlFor(image).url()}
            // src={image}
            alt={title}
            className="object-cover"
            width={400}
            height={300}
          />
        </div>

        {/* Title */}
        <div className="p-4 flex justify-center items-center bg-white">
          <h3 className="text-lg text-foreground font-bold">{title}</h3>
        </div>
      </CardContent>
    </Card>
  );
}
