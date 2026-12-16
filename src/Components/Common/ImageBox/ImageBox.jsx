import React from "react";

function ImageBox({
  src = "img",
  alt = "imgalt",
  height = "50px",
  width = "100px",
  max_width = "500px",
  sx = {},
}) {
  return (
    <img
      src={src}
      alt={alt}
      height={height}
      width={width}
      style={{
        max_width: max_width,
        ...sx,
      }}
    ></img>
  );
}

export default ImageBox;
