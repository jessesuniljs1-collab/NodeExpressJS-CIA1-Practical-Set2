let patients = [
    { name: "Rahul", age: 25 },
    { name: "Sneha", age: 32 },
    { name: "Arjun", age: 15 },
    { name: "Priya", age: 60 }
];

for (let patient of patients) {

    if (patient.age < 18) {
        continue;
    }

    console.log(patient.name, "-", patient.age);
}
