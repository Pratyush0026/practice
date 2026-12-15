export default async function FetchData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");

  const users = await res.json();



  return (
    <div>
      {users.map((user)=>(
        <p key={user.id}>
            username:
            {user?.username?? "username not found"}
        </p>
      ))}


    </div>
  );
}

const FetchData(){

}


:root{
    --bg-color:#ffffff;

}

[data-theme="dark"]{
    --bg-color:#000000;


}