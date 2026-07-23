let patients = [
    { name: "Rahul", age: 25 },
    { name: "Sneha", age: 32 },
    { name: "Arjun", age: 15 },
    { name: "Priya", age: 60 }
];

patients.push({
    name: "Kiran",
    age: 70
});

let oldestPatient = patients[0];

for (let patient of patients) {
    if (patient.age > oldestPatient.age) {
        oldestPatient = patient;
    }
}

console.log(oldestPatient);
