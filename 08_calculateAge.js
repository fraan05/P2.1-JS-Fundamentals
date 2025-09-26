function getAge(date1) {
    const d1 = new Date(date1);

    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    const differenceY = Math.abs(now - d1);

    const totalAge = (differenceY / (1000 *60 * 60 * 24 * 365));

    const aproxAge = Math.floor(totalAge)
    return (aproxAge);
}

console.log(getAge('2005-06-20'))