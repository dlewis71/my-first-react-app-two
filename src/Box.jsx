import React from "react";

export default function Box({ name, bgImage }) {
  const style = {
    width: "150px",
    height: "150px",
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
    fontWeight: "bold",
    margin: "10px",
    borderRadius: "8px",
  };

  return <div style={style}>{name}</div>;
}
