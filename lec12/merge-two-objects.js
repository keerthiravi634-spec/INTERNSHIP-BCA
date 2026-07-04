let student = {
    name: "Keerthi",
    age: 19
};

let details = {
    marks: 88,
    city: "Chennai"
};

let result = { ...student, ...details };

console.log(result);