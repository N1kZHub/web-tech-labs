function spinWords(text) {
    const words = text.split(" ");

    const result = words.map((word) => {
        if (word.length >= 5) {
            return word.split("").reverse().join("");
        }

        return word;
    });

    return result.join(" ");
}

console.log(spinWords("Привет от Legacy"));
console.log(spinWords("This is a test"));