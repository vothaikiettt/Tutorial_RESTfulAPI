import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [CountID, setCountID] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const res = await fetch("https://api.escuelajs.co/api/v1/products/");
      const data = await res.json();
      console.log(data);
      setCountID(data);
    };
    getData();
  }, []);

  return (
    <>
      <div>
        <h1>danh sách bài viết</h1>
        {CountID.map((CountID) => (
          <div key={CountID.id}>
            <h3>{CountID.title}</h3>
            <h2>{CountID.price}</h2>
            <img src={CountID?.images[1]} alt={"bức tranh thứ ",CountID.id} />
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
