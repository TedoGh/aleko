import { client } from "@/lib/sanityClient";
import { MenuCard } from "./MenuCard";
import { useLocale, useTranslations } from "next-intl";
import { getLocale } from "next-intl/server";
import { Link } from "../../i18n/navigation";
import Image from "next/image";
import ctg from "../../assets/image/fish.jpg";
export async function getMenuData(locale: string) {
  const query = `*[_type == "category"] {
  _id,
 "title": title.${locale},
  "photo": photo.asset._ref,
}`;
  const data = await client.fetch(
    query,
    {
      locale,
    },
    { cache: "no-store" },
  );
  return data;
}
const Menu = async () => {
  const locale = await getLocale();
  const menuData = await getMenuData(locale);
  return (
    <div className="py-8">
      <div className="text-center" style={{ marginBottom: "56px" }}>
        <span style={{ color: "#d4af37", fontWeight: "500" }}>
          აღმოაჩინეთ გემო
        </span>
        <h1
          className="font-bold"
          style={{ fontSize: "56px", marginBottom: "12px" }}
        >
          რესტორნის მენიუ
        </h1>
        <div
          style={{
            width: "100px",
            height: "4px",
            background: "#d4af37",
            borderRadius: "16px",
            margin: "auto",
            marginBottom: "24px",
          }}
        ></div>
        <p
          style={{
            maxWidth: "630px",
            margin: "auto",
            fontSize: "16px",
            lineHeight: "1.625",
            color: "#94a3b8",
          }}
        >
          ჩვენ გთავაზობთ დახვეწილ გარემოს და უნიკალურ კულინარიულ მოგზაურობას,
          სადაც ტრადიციული გემოები თანამედროვე ხელოვნებას ხვდება.
        </p>
      </div>
      <div className="container">
        <div>
          <div className="grid grid-cols-3 gap-6 md:grid-cols-3 py-6">
            <div>
              <div
                style={{
                  borderRadius: "16px",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <div>
                  <Image
                    src={ctg}
                    alt=""
                    style={{ filter: "brightness(0.6)" }}
                  />
                </div>
                <div
                  className="absolute"
                  style={{ bottom: "0", textAlign: "center", width: "100%" }}
                >
                  <h3
                    className="font-black"
                    style={{ fontSize: "24px", padding: "32px" }}
                  >
                    თევზეული
                  </h3>
                </div>
              </div>
            </div>
            {/* {menuData.map((item: any, key: number) => {
              return (
                <div key={item._id}>
                  <Link href={`/category/${item._id}`}>
                    <div className="catgr">
                      <Image src={ctg} width={40} alt="" />
                      <div style={{ marginTop: "15px" }}>
                        <span>{item.title}</span>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })} */}
            {/* <MenuCard title="ცომეული" />
            <MenuCard title="ხორცეული" />
            <MenuCard title="ცხელები" />
            <MenuCard title="ცივები" />
            <MenuCard title="სალათები" /> */}
          </div>

          {/* <div className="menu-item">
            <MenuCard />
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Menu;
