function pickPropArray(objects, property) {
    const values = [];

    for (const object of objects) {
        if (Object.hasOwn(object, property)) {
            values.push(object[property]);
        }
    }

    return values;
}

const students = [
    { name: "Павел", age: 20 },
    { name: "Иван", age: 20 },
    { name: "Эдем", age: 20 },
    { name: "Денис", age: 20 },
    { name: "Виктория", age: 20 },
    { age: 40 },
];

console.log(pickPropArray(students, "name"));