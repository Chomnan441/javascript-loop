// Exercise #4: Displaying Restaurant Name
let restaurants = ["KFC", "MOMO PARADISE", "Nabezo"];
let newRestaurants = [];
// Start coding here
for(let i = 0; i < restaurants.length; i++) {
    let promo = "Restaurant Name: " + restaurants[i];
    newRestaurants.push(promo);
}
console.log(newRestaurants);
