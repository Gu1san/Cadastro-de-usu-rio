import { getElement, updateInterface } from "./utils.js";

const api = "https://crudcrud.com/api/594a57d0dee24f64b57744d91b1ccb1b/users";
const table = getElement("table");

async function createUser(name, email) {
  try {
    const response = await fetch(api, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email }),
    });
    if (!response.ok) throw new Error("Response status: " + response.status);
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

    updateInterface(users, table);
  } catch (err) {
    console.log(err.message);
    return null;
  }
}

document.addEventListener("DOMContentLoaded", getUsers());

getElement("submit-btn").addEventListener("click", () => {
  const email = getElement("email");
  const name = getElement("name");
  createUser(name.value, email.value);
});
