import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";


const firstBook = {
  name: "Deluxe Hot Chocolate",
  price: "5.99",
  calories: "350",
  image:
    "https://www.foodandwine.com/thmb/wn0viyKCsvqfHHrx7zyDDAFUcog=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/Indulgent-Hot-Chocolate-FT-RECIPE0223-fd36942ef266417ab40440374fc76a15.jpg",
};

const secondBook = {
  name: "boozy peppermint hot chocolate",
  price: "5.99",
  calories: "350",
  image:
    "https://bakerbynature.com/wp-content/uploads/2024/01/Hot-Chocolate-3.jpg",
};

const thirdBook = {
  name: "Salted Caramel Hot Chocolate",
  price: "5.99",
  calories: "350",
  image:
    "https://www.cookingclassy.com/wp-content/uploads/2018/10/hot-chocolate-15-768x1152.jpg",
};

const fourthBook = {
  name: "Gingerbread Hot Chocolate",
  price: "5.99",
  calories: "350",
  image:
    "https://www.cravingsofalunatic.com/wp-content/uploads/2017/12/Gingerbread-Hot-Chocolate-12-682x1024.jpg",
};

const HotchocoList = () => {
  return (
    <section className="hotchocolist">
      <Hotchoco
        name={firstBook.name}
        price={firstBook.price}
        calories={firstBook.calories}
        image={firstBook.image}
      />
      <Hotchoco
        name={secondBook.name}
        price={secondBook.price}
        calories={secondBook.calories}
        image={secondBook.image}
      />
      <Hotchoco
        name={thirdBook.name}
        price={thirdBook.price}
        calories={thirdBook.calories}
        image={thirdBook.image}
      />
      <Hotchoco
        name={fourthBook.name}
        price={fourthBook.price}
        calories={fourthBook.calories}
        image={fourthBook.image}
      />
    </section>
  );
};

const Hotchoco = (props) => {
  return (
    <article className="hotchoco">
      <img src={props.image} alt={props.name} />
      <h2>{props.name}</h2>
      <p>Price: ${props.price}</p>
      <p>Calories: {props.calories}</p>
    </article>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<HotchocoList />);
