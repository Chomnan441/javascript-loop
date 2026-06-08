let companyName = "TechUp Thailand";
let reversedCompanyName = "";

// Start coding here
for (let i = 0; i < companyName.length; i++) {
  console.log(companyName[i] + reversedCompanyName);
  reversedCompanyName = companyName[i] + reversedCompanyName;
}

console.log(reversedCompanyName);
