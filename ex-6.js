// Exercise #6: Reverse the String
let companyName = "TechUp Thailand";
let reverseName = "";

for (let i = companyName.length - 1; i >= 0; i--) {
    reverseName += companyName[i];
}

console.log(reverseName);