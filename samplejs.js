// // // Wait until page loads
// // document.addEventListener("DOMContentLoaded", function () {
// //     // 1️⃣ Hero Button Action
// //     const heroButton = document.querySelector(".hero button");
// //     heroButton.addEventListener("click", function () {
// //         alert("Welcome to the Indian Defence Forces website! 🇮🇳");
// //     });

// //     // 2️⃣ Form Submission Action
// //     const form = document.querySelector("form");
// //     form.addEventListener("submit", function (event) {
// //         event.preventDefault(); // stops page reload
// //         alert("✅ Your application has been submitted successfully!");
// //     });

// //     // 3️⃣ Highlight Table Rows on Hover
// //     const rows = document.querySelectorAll("tbody tr");
// //     rows.forEach(row => {
// //         row.addEventListener("mouseenter", () => {
// //             row.style.background = "#d6eaf8"; // light blue
// //         });
// //         row.addEventListener("mouseleave", () => {
// //             row.style.background = ""; // reset
// //         });
// //     });
// // });
// /* =====================================================
//    Defence Forces Website - Interactive JavaScript
//    Topics covered:
//    1. DOM Manipulation
//    2. Events (click, hover, submit)
//    3. Loops & Arrays
//    4. Conditional Statements
//    5. Form Validation
//    6. Table Manipulation
//    7. Timers
//    8. Local Storage
// ===================================================== */

// /* =====================================================
//    Defence Forces Website - Interactive JavaScript
//    LINE-BY-LINE EXPLANATION FOR BEGINNERS
// ===================================================== */

// // This line waits until the web page is fully loaded (all HTML ready)





// document.addEventListener("DOMContentLoaded", function () {

//     // =======================
//     // 1️⃣ HERO BUTTON ACTION
//     // =======================

//     // Select the first <button> inside the section with class "hero"
//     const heroBtn = document.querySelector(".hero button");

//     // Select the section itself (with class "hero")
//     const heroSection = document.querySelector(".hero");

//     // Add a "click event" to the button
//     heroBtn.addEventListener("click", () => {
//         // Show a pop-up message box
//         alert("Welcome to the Indian Defence Forces website! 🇮🇳");

//         // Change the text inside the <h1> in the hero section
//         heroSection.querySelector("h1").textContent = "Join Indian Defence Today!";

//         // Change the text inside the <p> in the hero section
//         heroSection.querySelector("p").textContent = "Serve the Nation with Pride!";

//         // Change the text written on the button
//         heroBtn.textContent = "Explore More 🔥";
//     });


//     // =======================
//     // 2️⃣ CARD TITLES COLOR CHANGE
//     // =======================

//     // Select all <h3> elements inside elements with class "card"
//     const cards = document.querySelectorAll(".card h3");

//     // Create an array of 3 colors
//     const colors = ["#e74c3c", "#3498db", "#f1c40f"];

//     // Go through each card one by one
//     cards.forEach((card, index) => {
//         // Change the text color of each <h3> to one of the colors
//         card.style.color = colors[index];
//     });


//     // =======================
//     // 3️⃣ FORM SUBMISSION VALIDATION
//     // =======================

//     // Select the <form> element
//     const form = document.querySelector("form");

//     // Select all radio inputs where name="gender"
//     const genderInputs = document.querySelectorAll('input[name="gender"]');

//     // Select the dropdown list (the <select> element)
//     const divisionSelect = document.querySelector('select');

//     // When the form is submitted...
//     form.addEventListener("submit", function(e) {
//         // Stop the page from refreshing
//         e.preventDefault();

//         // Get the value typed inside the first text input (Name)

//         const name = form.querySelector('input[type="text"]').value;

//         // Get the value typed inside the email input
//         const email = form.querySelector('input[type="email"]').value;

//         // If name or email is empty, show an alert and stop
//         if(name === "" || email === ""){
//             alert("Please fill all required fields!");
//             return; // exit function here
//         }

//         // Empty variable for gender
//         let gender = "";

//         // Check which gender radio button is selected
//         genderInputs.forEach(input => { 
//             if(input.checked) {
//                 // Get the label text written next to the radio button
//                 gender = input.nextSibling.textContent.trim();
//             }
//         });

//         // If gender is Male AND division chosen is Army
//         if(gender === "Male" && divisionSelect.value === "Army") {
//             alert(`Army is a perfect choice for you, ${name}!`);
//         }
//         // If gender is Female AND division chosen is Navy
//         else if(gender === "Female" && divisionSelect.value === "Navy") {
//             alert(`Navy suits your profile, ${name}!`);
//         }
//         // Otherwise show a normal thank you message
//         else {
//             alert(`Thank you ${name}! Your application to ${divisionSelect.value} has been submitted.`);
//         }

//         // Reset/clear the form after submission
//         form.reset();
//     });


    // =======================
    // 4️⃣ TABLE ROW HOVER EFFECT
    // =======================

    // // Select all table rows inside the <tbody>
    // const rows = document.querySelectorAll("tbody tr");

    // // For each row in the table
    // rows.forEach(row => {
    //     // When mouse goes on the row
    //     row.addEventListener("mouseenter", () => {
    //         // Change background color to light blue
    //         row.style.background = "#d6eaf8";
    //     });

    //     // When mouse leaves the row
    //     row.addEventListener("mouseleave", () => {
    //         // Remove the background color
    //         row.style.background = "";
    //     });
    // });


    // // =======================
    // // 5️⃣ ADD NEW ROW TO TABLE
    // // =======================

    // // Select the table body
    // const tableBody = document.querySelector("table tbody");

    // // Function to add a new mission row to the table
    // function addMission(operation, year, division) {
    //     // Create a new row <tr>
    //     const row = document.createElement("tr");

    //     // Fill the row with data cells <td>
    //     row.innerHTML = `<td>${operation}</td><td>${year}</td><td>${division}</td>`;

    //     // Add this new row at the end of the table
    //     tableBody.appendChild(row);
    // }

    // // Add one mission as an example
    // addMission("Operation Shakti", 2020, "Air Force");


//     // =======================
//     // 6️⃣ NOTICE BOARD BLINK
//     // =======================

//     // Select the <p> inside the <aside> (notice)
//     const notice = document.querySelector("aside p");

//     // Variable to track whether visible or not
//     let visible = true;

//     // Run code every 1000 milliseconds (1 second)
//     setInterval(() => {
//         // If visible is true, hide it
//         // If visible is false, show it
//         notice.style.visibility = visible ? "hidden" : "visible";

//         // Flip the value of visible each time
//         visible = !visible;
//     }, 1000);


//     // =======================
//     // 7️⃣ CARD HOVER SCALE EFFECT
//     // =======================

//     // Select all cards
//     const facilityCards = document.querySelectorAll(".card");

//     // For each card
//     facilityCards.forEach(card => {
//         // When mouse enters card
//         card.addEventListener("mouseenter", () => {
//             card.style.transform = "scale(1.1)"; // make bigger
//             card.style.backgroundColor = "#f7dc6f"; // change color
//         });

//         // When mouse leaves card
//         card.addEventListener("mouseleave", () => {
//             card.style.transform = "scale(1)"; // reset size
//             card.style.backgroundColor = "#d5dbdb"; // reset color
//         });
//     });


//     // =======================
//     // 8️⃣ SAVE NAME IN LOCAL STORAGE
//     // =======================

//     // When form is submitted
//     form.addEventListener("submit", function(e){
//         e.preventDefault(); // stop page refresh again

//         // Get the name typed by user
//         const name = form.querySelector('input[type="text"]').value;

//         // If name is not empty
//         if(name !== ""){
//             // Save it in browser memory (local storage)
//             localStorage.setItem("applicantName", name);

//             // Print message in console for checking
//             console.log("Applicant name saved in local storage:", name);
//         }
//     });

// }); // End of DOMContentLoaded
































document.addEventListener("DOMContentLoaded",function(){
//======================================================
//[1.]hero button action

//Selecting first <button>
const heroBtn=document.querySelector(".hero button");

//Selecting section itsef
const heroSection=document.querySelector(".hero");

//Added a "click event" to the button
heroBtn.addEventListener("click",()=>{s

//Showed a pop-up message box
alert("Welcome to the Indian Defence Forces Website!");

//Changed Text content of <h1>
heroSection.querySelector("h1").textContent="Join Indian defence Today!";

//Changed Text content of button
heroBtn.textContent="Explore again";
}
);

//================================================
// [2] Card Titles Color Change
//================================================

//Select all <h3> elemnts with class "card"
const cards=document.querySelectorAll(".card h3");

//create an array of 3 colors
const colors=["#e74c3c","#3498db","#f1c40f"];

//go through each card one by one
cards.forEach((ele, index)=>{

    //change the text color of each <h3> to one of the colors
    ele.style.color=colors[index];

});

//================================================
// [2] Notice Board Blink
//================================================

// const notice=document.querySelector("aside p");

// let visible=true;

// setInterval(()=>{

//     notice.style.visibility=visible?"hidden":"visible";

//     visible=!visible;

// },1000);


//================================================
// [3] Form Submission Validation
//================================================

const form =document.querySelector("form");


const genderInputs = document.querySelectorAll('input[name="gender"]');

const divisonSelect= document.querySelector('select');


form.addEventListener("submit",function(e){
    
    e.preventDefault();

    const name=form.querySelector('input[type="text"]').value;

    const email=form.querySelector('input[type="email"]').value;

    if(name==="" || email===""){

        alert("Please fill all required fields!")
        
        return;

    }

    let gender="";

    genderInputs.forEach(input=>{

        if(input.checked){

            gender=input.nextSibling.textCon
            tent.trim();
        }


    })

    if (gender==='Male' && divisonSelect.value==='Army'){
        alert(`Army suits your profile, ${name}!`);
    }
    else if(gender==='Female' && divisonSelect.value==='Navy'){

        alert(`Navy suits your profile, ${name}!`);

    }
    else{
        alert(`thank you ${name}! Your application has been successfully submitted.`)
    }

    form.reset();












 



})
























    





})


