// let person={
//             fname:"Radhika",
//             age:21
// }
// let myWorks={
//     work:() => {
//     console.log("I am Working");
//     }
// }
// let myHobbies={
//     music:()=>{
//         console.log("I am Listening Music");
        
//     }
// }
// person.__proto__=myWorks;

// myWorks.__proto__=myHobbies;
// console.log(person)
// person.work()
// person.music()
//----------------------------------------------------------------------------------------------
// Example-1 :

// let spaceAgency={
//     agencyName:"ISRO",
//     country:"INDIA",
//     displayAgency: function () {
//         console.log("Agency Name : ",this.agencyName)
//         console.log("Country : ",this.country)
//     },
// };

// let spaceMission={
//     missionName: "Chandrayaan-3",
//     destination: "Moon",
//     launchYear: 2023,
//     displaySpaceMission: function() {
//         console.log("Mission Name : ",this.missionName)
//         console.log("Destination : ",this.destination)
//         console.log("Launch Year : ",this.launchYear)
//     },
// }

// let spaceCraft={
//     spaceCraftName: "Vikram Lander",
//     spaceCraftType: "Lander",
//     craftStatus: "Successful",
//     displaySpaceCraft: function () {
//         console.log("SpaceCraft Name : ",this.spaceCraftName)
//         console.log("SpaceCraft Type : ",this.spaceCraftType)
//         console.log("Status : ",this.craftStatus)
//     },
// }
// spaceMission.__proto__=spaceCraft
// spaceAgency.__proto__=spaceMission

// spaceAgency.displayAgency()
// console.log("--------------------------------------------------");
// spaceAgency.displaySpaceMission()
// console.log("--------------------------------------------------");
// spaceAgency.displaySpaceCraft()

//-----------------------------------------------------------------------------------------------

// Example-2 :

// let cafe = {
//     cafeName: "Brew Bliss",
//     location: "Hyderabad",

//     displayCafe: function() {
//         console.log("Cafe Name:", this.cafeName);
//         console.log("Location:", this.location);
//     }
// };

// let menu = {
//     itemName: "Cappuccino",
//     price: 180,

//     displayMenu: function() {
//         console.log("Item Name:", this.itemName);
//         console.log("Price:", this.price);
//     }
// };

// let payment = {
//     paymentMethod: "UPI",
//     paymentStatus: "Successful",

//     displayPayment: function() {
//         console.log("Payment Method:", this.paymentMethod);
//         console.log("Payment Status:", this.paymentStatus);
//     }
// };

// menu.__proto__ = payment;
// cafe.__proto__ = menu;


// console.log("----- Cafe Details -----");
// cafe.displayCafe();
// cafe.displayMenu();
// cafe.displayPayment()

//-----------------------------------------------------------------------------------------------

// Example-3 :


let hotel = {
    hotelName: "Grand Palace",
    location: "Hyderabad",

    displayHotel: function() {
        console.log("Hotel Name:", hotel.hotelName);
        console.log("Location:", hotel.location);
    }
};

let room = {
    roomNumber: 501,
    roomType: "Deluxe",
    price: 5000,

    displayRoom: function() {
        console.log("Room Number:", this.roomNumber);
        console.log("Room Type:", this.roomType);
        console.log("Price per Night:", this.price);
    }
};

let booking = {
    guestName: "Radhika",
    checkInDate: "20 October 2026",
    bookingStatus: "Confirmed",

    displayBooking: function() {
        console.log("Guest Name:", this.guestName);
        console.log("Check-in Date:", this.checkInDate);
        console.log("Booking Status:", this.bookingStatus);
    }
};

room.__proto__ = booking;
hotel.__proto__ = room;
hotel.displayHotel();
console.log("--------------------------------------------");
hotel.displayRoom();
console.log("--------------------------------------------");
hotel.displayBooking()






