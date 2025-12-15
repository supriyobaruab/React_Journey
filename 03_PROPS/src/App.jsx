import React from "react";
import Card from "./components/Cards";
const App = () => {
  return (
    <div>
      <Card
        user="Shaown"
        age={21}
        image="https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001877.png"
      />
      <Card
        user="Sujoy"
        age={21}
        image="https://img.freepik.com/free-vector/smiling-young-man-illustration_1308-174669.jpg?semt=ais_hybrid&w=740&q=80"
      />
    </div>
  );
};

export default App;
