// fetching an api in js

// async function getUsers() {
//   try {
//     const response = await fetch("https://jsonplaceholder.typicode.com/users");

//     if (!response.ok) {
//       throw new Error("Request failed" + response.status);
//     }

//     const users = await response.json();
//     let output = "";

//     users.forEach(function (user) {
//       output += `
//         <div> 

//         <h3>${user.name}</h3>
//         <p>${user.username}</p>
//         <p>${user.email}</p>




//         </div>
//         `;

//       document.getElementById("users").innerHTML = output;
//     });
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// getUsers()




function isArmstrong(n){
    const digits = String(n).split("")
    const power = digits.length

    let sum =0;

    for(let i=0; i<digits.length; i++){
        sum+= Number(digits[i])** power;
    }

    return sum === n;
}

console.log(isArmstrong(153))