import { MenuCard } from "../../components/MenuCard";
import { client, urlFor } from "@/lib/sanityClient";
import { getLocale } from "next-intl/server";
import Image from "next/image";
import fish from "../../../assets/image/fish.jpg";
import Hero from "../../components/Hero";

interface Products {
  title: string;
  photo: string;
  price: string;
}

interface Test {
  bg: string;
  title: string;
}
interface Props {
  category: Test;
  products: Products[];
}
export async function getProductData({ locale, slug }: any) {
  const query = `
    {
      "category": *[_type == "category" && _id == '${slug}'][0]{
        "bg": bg.asset._ref,
        "title": title.${locale}
      },
      "products": *[_type == "product" && category._ref == '${slug}']{
        "title": title.${locale},
        "photo": photo.asset._ref,
        price
      }
}
  `;

  const data = await client.fetch(query, { slug }, { cache: "no-store" });

  return data;
}
const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const locale = await getLocale();
  const menuData: Props = await getProductData({ locale, slug });

  console.log(menuData);
  return (
    <div>
      <Hero bg={menuData.category.bg} title={menuData.category.title} />
      <div className="container">
        {/* <Image
          src={urlFor(menuData.category.bg).url()}
          width={300}
          height={300}
          alt=""
          className="w-full h-auto object-cover"
        /> */}
        <div className="grid grid-cols-3 gap-6 md:grid-cols-3 py-6">
          {menuData.products.map((item: Products, key: number) => {
            // return <MenuCard key={key} title={item.title} image={item.photo} />;
            return (
              <div key={key}>
                <div className="bg">
                  <div className="relative">
                    <Image
                      src={urlFor(item.photo).url()}
                      width={300}
                      height={300}
                      alt=""
                      className="w-full h-auto object-cover"
                    />
                    <div className="absolute px-4 py-1.5 bg-black/60 backdrop-blur-md price">
                      {item.price} €
                    </div>
                  </div>
                  <div className="trtrt">
                    <div className="p-4 text-white font-bold text-center">
                      {item.title}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {/* <div>
            <div className="bg">
              <div className="relative">
                <Image
                  src={fish}
                  width={300}
                  height={300}
                  alt=""
                  className="w-full h-auto object-cover"
                />
                <div className="absolute px-4 py-1.5 bg-black/60 backdrop-blur-md price">
                  119 €
                </div>
              </div>
              <div className="trtrt">
                <div className="p-4 text-white font-bold text-center">
                  ხაჭაპური
                </div>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default page;
