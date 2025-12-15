import React from "react";

const App = (props) => {
  let user = props.user;
  return (
    <div className="parent">
      <p>{user}</p>
    </div>
  );
};

export default App;
