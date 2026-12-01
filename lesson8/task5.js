function longestCommonPrefix(strings) {
    if (strings.length === 0) {
        return "";
    }

    let prefix = strings[0];

    for (const word of strings.slice(1)) {
        while (!word.startsWith(prefix)) {
            prefix = prefix.slice(0, -1);
        }

        if (prefix.length < 2) {
            return "";
        }
    }

    return prefix.length >= 2 ? prefix : "";
}

console.log(JSON.stringify(longestCommonPrefix(["цветок", "цветы", "цветение"])));
console.log(JSON.stringify(longestCommonPrefix(["цветок", "поток", "хлопок"])));
console.log(JSON.stringify(longestCommonPrefix(["кот", "кит"])));