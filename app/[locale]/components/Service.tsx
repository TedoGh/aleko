import Image from "next/image";
import service1 from "../../assets/image/service-1.jpeg";

const Service = () => {
  return (
    <div>
      <div className="text-center">
        <h1
          className="font-bold"
          style={{ fontSize: "34px", marginBottom: "12px" }}
        >
          სერვისები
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
          marginBottom: "56px",
        }}
      >
        <Image src={service1} width={400} height={400} alt="" />
      </div>
    </div>
  );
};

export default Service;
