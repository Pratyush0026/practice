import React, { useEffect, useState } from "react";

const FetchData = () => {
  const [api_data, setapi_data] = useState([]);

  useEffect(() => {
    const fetchDataFromApi = async () => {
      const fetch_data = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
      );
      const data = await fetch_data.json();
      console.log(data);
      setapi_data(data);
    };

    fetchDataFromApi();
  }, []);

  return (
    <>
      <div>FetchData from API:</div>;
      {api_data.map((data) => (
        <div key={data.id}>
          <p>{data.userid}</p>
          <p>{data.title}</p>
        </div>
      ))}
    </>
  );
};

export default FetchData;
