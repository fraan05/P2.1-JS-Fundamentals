function MultTable(number) {
    const num = new Number(number);
    let table = '';

    for (let i=0; i<=10; i++){
        const result = (num * i);
        table += `${num} * ${i} = ${result}\n`;
    }
    return table;
}
console.log(MultTable(4));

function AllMultTable(a) {
    let num = a;
    let table2 = '';

    while (num < 11) {
        for (let i=0; i<=10; i++){
        const result = (num * i);
        table2 += `${num} * ${i} = ${result}\n`;
        }
    num++
    }
    return table2;
}
console.log(AllMultTable(1));