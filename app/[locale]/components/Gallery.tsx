import { client } from "@/lib/sanityClient";
import GalleryItem from "./GalleryItem";

export async function getGalleryData() {
  const query = `*[_type == "gallery"] {
   "images": images[].asset->{
      _id,
      url
    }
}`;
  const data = await client.fetch(query, {}, { cache: "no-store" });
  return data;
}

const Gallery = async () => {
  const galleryData = await getGalleryData();

  return (
    <div>
      <div className="text-center">
        <h1
          className="font-bold"
          style={{ fontSize: "34px", marginBottom: "12px" }}
        >
          გალერეა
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
        />
      </div>
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "24px",
          overflow: "hidden",
          marginBottom: "56px",
        }}
      >
        <GalleryItem data={galleryData} />
      </div>
    </div>
  );
};

export default Gallery;
