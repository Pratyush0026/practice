const fetchData = async () => {
  const api = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await api.json();
  console.log(data);
};

fetchData();
