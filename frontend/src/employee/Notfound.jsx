import React from "react";

const NotFound = () => {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        padding: "20px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "25px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "54px",
            margin: 0,
            fontWeight: 500,
          }}
        >
          404
        </h1>

        <div
          style={{
            width: "1px",
            height: "60px",
            backgroundColor: "#ccc",
          }}
        ></div>

        <h2
          style={{
            margin: 0,
            fontWeight: 400,
            fontSize: "24px",
          }}
        >
          This page could not be found.
        </h2>
      </div>
    </div>
  );
};

export default NotFound;