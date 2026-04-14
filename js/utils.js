export function getElement(id) {
  return document.getElementById(id);
}

export function updateInterface(users, table) {
  users.forEach((e) => {
    table.innerHTML += `
        <tr>
            <td>${e.name}</td>
            <td>${e.email}</td>
        </tr>`;
  });
}
