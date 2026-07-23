let patients = [
    { name: "Rahul", age: 25 },
    { name: "Sneha", age: 32 },
    { name: "Arjun", age: 15 },
    { name: "Priya", age: 60 }
];

patients.pop();

patients.sort((a, b) => a.age - b.age);

for (let patient of patients) {
    console.log(`Name: ${patient.name}, Age: ${patient.age}`);
}
