"use strict";
const byId = id => document.getElementById(id);
const rows = Booking.initial();
const time = hour => String(hour).padStart(2, "0") + ":00";
for (let hour = 9; hour <= 18; hour++) {
  if (hour < 18) byId("start").add(new Option(time(hour), hour));
  if (hour > 9) byId("end").add(new Option(time(hour), hour));
}

function render() {
  const grid = byId("schedule");
  grid.replaceChildren(document.createElement("span"));
  for (let hour = 9; hour < 18; hour++) {
    const label = document.createElement("span");
    label.className = "hour";
    label.textContent = time(hour);
    grid.append(label);
  }
  for (const resource of [1, 2]) {
    const name = document.createElement("strong");
    name.textContent = "Ресурс " + resource;
    grid.append(name);
    for (let hour = 9; hour < 18; hour++) {
      const slot = document.createElement("button");
      slot.className = "slot";
      slot.disabled = rows.some(b => b.resource === resource && b.active && b.start <= hour && hour < b.end);
      slot.title = name.textContent + ", " + time(hour) + "–" + time(hour + 1) + (slot.disabled ? ", занято" : ", свободно");
      slot.setAttribute("aria-label", slot.title);
      slot.onclick = () => {
        byId("resource").value = resource;
        byId("start").value = hour;
        byId("end").value = hour + 1;
        byId("message").textContent = "";
        byId("user").focus();
      };
      grid.append(slot);
    }
  }
  const log = byId("log");
  log.replaceChildren();
  for (const b of [...rows].reverse()) {
    const row = log.insertRow();
    for (const item of ["№" + b.id, b.user, b.resource, time(b.start) + "–" + time(b.end)])
      row.insertCell().textContent = item;
    const status = document.createElement("span");
    status.className = b.active ? "status" : "status cancelled";
    status.textContent = b.active ? "Подтверждена" : "Отменена";
    row.insertCell().append(status);
  }
}

byId("form").onsubmit = event => {
  event.preventDefault();
  const message = byId("message");
  try {
    const booking = Booking.reserve(rows, ...["user", "resource", "start", "end"].map(id => Number(byId(id).value)));
    render();
    message.className = "";
    message.textContent = "Бронь №" + booking.id + " подтверждена.";
  } catch (error) {
    message.className = "error";
    message.textContent = error.message;
  }
};
render();
