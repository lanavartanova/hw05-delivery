1. წევრი

// data
let orderTotal = 30;
let deliveryDistance = 10;
let isMember = true;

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

შედეგი: Free delivery for you. Order total: 30

2. დიდი შეკვეთა

// data
let orderTotal = 100;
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

შედეგი: Free delivery for you. Order total: 100

3. პატარა შეკვეთა

let orderTotal = 10;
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

შედეგი: Order total: 10. Delivery fee: 8

შეცდომა რომელიც დავუშვი:
isMember-ში ერთი ასო გამომრჩა და ამის გამო ReferenceError ამომიგდო. შეცდომის ხაზი ვიპოვე, გადავიკითხე კოდი და გავასწორე
