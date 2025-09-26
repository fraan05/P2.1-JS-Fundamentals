function NAndC(name, color) {
    let N = String(name);
    let C = String(color);

    let Phrase = `Hello ${N}, your favorite color is ${C}!`

    return Phrase;
}

console.log (NAndC(`Alex`, `Black`));