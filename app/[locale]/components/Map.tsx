import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

const Map = () => {
  return (
    <div
      style={{
        backgroundColor: "#1f1f1f",
        borderRadius: "16px",
        overflow: "hidden",
      }}
    >
      <div className="flex">
        <div style={{ padding: "40px", width: "35%" }}>
          <div>
            <h1 className="font-black" style={{ fontSize: "30px" }}>
              გვეწვიეთ
            </h1>
            <div style={{ marginTop: "32px" }}>
              <div
                className="flex items-start gap-3"
                style={{ marginBottom: "16px" }}
              >
                <FaMapMarkerAlt size={24} color="#D4AF37" />
                <div>
                  <h4 className="font-bold" style={{ marginBottom: "0.25rem" }}>
                    მისამართი
                  </h4>
                  <span>თბილისი, ი. ჭავჭავაძის გამზირი 37</span>
                </div>
              </div>

              <div
                className="flex items-start gap-3"
                style={{ marginBottom: "16px" }}
              >
                <FaMapMarkerAlt size={24} color="#D4AF37" />
                <div>
                  <h4 className="font-bold" style={{ marginBottom: "0.25rem" }}>
                    მისამართი
                  </h4>
                  <span>თბილისი, ი. ჭავჭავაძის გამზირი 37</span>
                </div>
              </div>

              <div
                className="flex items-start gap-3"
                style={{ marginBottom: "16px" }}
              >
                <FaMapMarkerAlt size={24} color="#D4AF37" />
                <div>
                  <h4 className="font-bold" style={{ marginBottom: "0.25rem" }}>
                    მისამართი
                  </h4>
                  <span>თბილისი, ი. ჭავჭავაძის გამზირი 37</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2733.497333016105!2d44.74193397560664!3d41.72553977495297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4044731af1c91591%3A0xab872b019aedaa11!2z4YOT4YOU4YOa4YOY4YOh4YOY!5e1!3m2!1ska!2sge!4v1771954576153!5m2!1ska!2sge"
            width={800}
            height={450}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
};

export default Map;
