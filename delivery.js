/* delivery.js - calculating the cost of deivery
- delivery is free for a minimal payment of 50$
- if a customer is our member with a coupon - free delivery on every payment 
- standard delivery fee is 3 + 0.5 for every km */

// data
let orderTotal = 30;
let deliveryDistance = 10;
let isMember = false;

//calculation
let deliveryFee = 3 + 0.5 * deliveryDistance;

//decision
if (isMember === true || orderTotal >= 50) {
    deliveryFee = 0;
} 

//result
if (deliveryFee === 0) {
    console.log(`Free delivery for you. Order total: ${orderTotal}`);
} else {
    console.log(`Order total: ${orderTotal}. Delivery fee: ${deliveryFee}`);
}