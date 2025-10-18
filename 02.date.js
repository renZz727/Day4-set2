function findWeek(arr) {
  weeks = [];
  dates = [];
  arr.forEach((element) => {
    weeks.push((element.getMonth() + 1) * 4);
    dates.push(element.getDate());
  });
  console.log(weeks);
  console.log(dates);
  obj = [];
  weeks.forEach((w) => {
    count = 1;
    obj.push({ weekNumber: w, birthdays: count });
  });
  return obj;
}

console.log(
  findWeek([new Date(2025, 0, 4), new Date(2025, 2, 8), new Date(2025, 5, 23)])
);
