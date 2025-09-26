//Write a normal function that calculates the number of days between two given dates.
function calcDays(date1, date2) {
    const d1 = new Date(date1);
    const d2 = new Date(date2);

    const differenceT = Math.abs(d2 - d1);

    const differenceD = Math.ceil(differenceT / (100 * 60 * 60 * 24));

    return differenceD;
}
console.log(daysBetweenDates('2025-09-26', '2025-10-01'));