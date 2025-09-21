import React, { useState, useEffect } from "react";

const App = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    window.iina.onMessage("stashInfo", setData);
  });

  return (
    <div class="overlay">
      {data ? (
        <div class="inner">
          <h1>{data.title}</h1>
          <h2>{data.date}</h2>
          <img src={data.paths.screenshot} />
        </div>
      ) : (
        "loading..."
      )}
    </div>
  );
};

export default App;
