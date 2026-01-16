const Hotchoco = (props) => {
  const { name, price, calories, image, index } = props;
  console.log(index);
  return (
    <article className="hotchoco">
      <div>
        <span className="hotchoco-number">{index + 1}</span>
      </div>
      <div className="contents">
        <img src={image} alt={name} />
        <h2>{name}</h2>
        <p>Price: ${price}</p>
        <p>Calories: {calories}</p>
      </div>
      <div className="order">
        <button>View recipe</button>
      </div>
    </article>
  );
};
export default Hotchoco;
