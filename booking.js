"use strict";

const Booking = (() => {
  function initial() {
    return [
      { id: 1, user: 101, resource: 1, start: 10, end: 12, active: true },
      { id: 2, user: 102, resource: 2, start: 11, end: 13, active: true },
      { id: 3, user: 103, resource: 1, start: 14, end: 15, active: false }
    ];
  }

  function reserve(rows, user, resource, start, end) {
    if (!Number.isInteger(user) || user < 1 || user > 2147483647)
      throw new Error("Введите положительный целый ID пользователя до 2147483647.");
    if (![1, 2].includes(resource)) throw new Error("Выберите ресурс 1 или 2.");
    if (![start, end].every(Number.isInteger) || start < 9 || end > 18 || start >= end)
      throw new Error("Выберите интервал в пределах 09:00–18:00. Конец должен быть позже начала.");
    const conflict = rows.find(b => b.active && b.resource === resource && start < b.end && end > b.start);
    if (conflict) throw new Error("Это время занято бронью №" + conflict.id + ". Выберите другой интервал.");
    const row = { id: rows.length + 1, user, resource, start, end, active: true };
    rows.push(row);
    return row;
  }
  return { initial, reserve };
})();
if (typeof module !== "undefined") module.exports = Booking;
