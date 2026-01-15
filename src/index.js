import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";

const chocolate = [
  {
    id: 1,
    name: "Deluxe Hot Chocolate",
    price: "5.99",
    calories: "350",
    image:
      "https://www.foodandwine.com/thmb/wn0viyKCsvqfHHrx7zyDDAFUcog=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/Indulgent-Hot-Chocolate-FT-RECIPE0223-fd36942ef266417ab40440374fc76a15.jpg",
  },

  {
    id: 2,
    name: "boozy peppermint hot chocolate",
    price: "5.99",
    calories: "350",
    image:
      "https://bakerbynature.com/wp-content/uploads/2024/01/Hot-Chocolate-3.jpg",
  },

  {
    id: 3,
    name: "Salted Caramel Hot Chocolate",
    price: "5.99",
    calories: "350",
    image:
      "https://www.cookingclassy.com/wp-content/uploads/2018/10/hot-chocolate-15-768x1152.jpg",
  },

  {
    id: 4,
    name: "Gingerbread Hot Chocolate",
    price: "5.99",
    calories: "350",
    image:
      "https://www.cravingsofalunatic.com/wp-content/uploads/2017/12/Gingerbread-Hot-Chocolate-12-682x1024.jpg",
  },
];

const HotchocoList = () => {
  return (
    <section className="hotchocolist">
      {chocolate.map((test) => {
        return <Hotchoco {...test} key={test.id} />;
      })}
    </section>
  );
};

const Hotchoco = (props) => {
  const { name, price, calories, image } = props;
  return (
    <article className="hotchoco">
      <div className="contents">
        <img src={image} alt={name} />
        <h2>{name}</h2>
        <p>Price: ${price}</p>
        <p>Calories: {calories}</p>
      </div>
      <div className="order">
        <button>Add to Cart</button>
      </div>
    </article>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<HotchocoList />);
