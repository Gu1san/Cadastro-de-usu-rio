const api = "https://crudcrud.com/api/594a57d0dee24f64b57744d91b1ccb1b/users";
const table = document.getElementById("table");

async function createUser(name, email) {
  try {
    const response = await fetch(api, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username: name, email: email }),
    });

    console.log(response);

    if (!response.ok) throw new Error("Response status: " + response.status);

    const newUser = await response.json();

    getUsers();
  } catch (err) {
    console.log(err.message);
  }
}

async function getUsers() {
  try {
    const response = await fetch(api);

    if (!response.ok) throw new Error("Response status: " + response.status);

    const users = await response.json();
    users.forEach((e) => {
      table.innerHTML += `
        <tr>
            <td>${e.username}</td>
            <td>${e.email}</td>
        </tr>`;
    });

    console.log(users);
  } catch (err) {
    console.log(err.message);
    return null;
  }
}

document.addEventListener("DOMContentLoaded", getUsers());

document.getElementById("submit-btn").addEventListener("click", () => {
  const email = document.getElementById("email");
  const name = document.getElementById("name");
  createUser(name.value, email.value);
});
