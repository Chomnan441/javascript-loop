// Exercise #6: Reverse the String
let companyName = "TechUp Thailand";

// Start coding here
let reversedCompanyName = "";
for (let i = companyName.length - 1; i >= 0; i--) {
    reversedCompanyName += companyName[i];
}

console.log(reversedCompanyName);
