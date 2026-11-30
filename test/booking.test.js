const test = require("node:test");
const assert = require("node:assert/strict");
const { initial, reserve } = require("../booking");

test("окончание одной брони может совпасть с началом следующей", () => {
  const rows = initial();
  assert.equal(reserve(rows, 104, 1, 12, 13).id, 4);
  assert.equal(rows.length, 4);
  assert.throws(() => reserve(rows, 104, 1, 12, 13), /№4/);
  assert.equal(rows.length, 4);
});

test("пересечение с подтверждённой бронью блокирует запрос", () => {
  for (const [start, end] of [[9, 11], [11, 13], [10, 11], [9, 13]]) {
    const rows = initial();
    assert.throws(() => reserve(rows, 104, 1, start, end), /№1/);
    assert.equal(rows.length, 3);
  }
});

test("отменённая бронь и занятость другого ресурса не мешают", () => {
  const rows = initial();
  assert.equal(reserve(rows, 104, 1, 14, 15).id, 4);
  assert.equal(reserve(rows, 104, 2, 10, 11).id, 5);
});

test("неверные параметры отклоняются без записи", () => {
  for (const input of [[0,1,9,10], [1,3,9,10], [1,1,8,9], [1,1,17,19],
                       [1,1,9,9], [1,1,15,14], [1,1,9.5,10], [2147483648,1,9,10]]) {
    const rows = initial();
    assert.throws(() => reserve(rows, ...input));
    assert.deepEqual(rows, initial());
  }
});

test("обе границы рабочего дня доступны для брони", () => {
  const rows = initial();
  assert.equal(reserve(rows, 104, 1, 9, 10).start, 9);
  assert.equal(reserve(rows, 104, 1, 17, 18).end, 18);
});
