import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";
import chocolate from "./data/chocolates";
import Hotchoco from "./components/hotchoco";

const HotchocoList = () => {
  return (
    <>
      <h1>Hot Chocolate List</h1>
      <section className="hotchocolist">
        {chocolate.map((test, index) => {
          return <Hotchoco {...test} key={test.id} index={index} />;
        })}
      </section>
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<HotchocoList />);
