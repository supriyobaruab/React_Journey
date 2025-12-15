import React from "react";

const Cards = (probs) => {
  return (
    <div>
      <div className="card">
        <img src={probs.image} alt="" />
        <h1>{probs.user}</h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
        <button>Show more</button>
      </div>
    </div>
  );
};

export default Cards;
