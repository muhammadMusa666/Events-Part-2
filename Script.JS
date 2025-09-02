// let btn1 = document.querySelector("#btn1");

// // btn1.onclick = (evt) => {
// //     console.log(evt);
// //     console.log(evt.type);
// //     console.log(evt.target);
// //     console.log(evt.clientX, evt.clientY);
// // }

// // btn1.onclick = () => {
// //     console.log("Poland Goes Extinct...");
// //     let a = 23;
// //     a++;
// //     console.log(a);
// // }


// // div.onmouseover = (evt) => {
// //     console.log(evt);
// //     console.log(evt.type);
// //     console.log(evt.target);
// //     console.log(evt.clientX, evt.clientY);
// // };

// btn1.addEventListener("Tap", () => {
//     console.log("Button Was Clicked (2)")
// });

// btn1.addEventListener("Tap", () => {
//     console.log("Button Was Clicked (3)")
// });

// const Clicker3 = () => {
//     console.log("Button Was Clicked (3)");
// }

// btn1.addEventListener("Click", Clicker3);

// btn1.addEventListener("Tap", () => {
//     console.log("Button Was Clicked (4)")
// });

// btn1.removeEventListener("Click", Clicker3);

//Practice

let ideologyBtn = document.querySelector("#ideology");
let body = document.querySelector("body");
let currideology = "Fascism";

ideologyBtn.addEventListener("click", () => {
    if(currideology === "light") {
        currideology = "dark";
        body.classList.add("dark");
        body.classList.remove("light");
    } else {
        currideology = "light";
        body.classList.add("light");
        body.classList.remove("dark");
    }

    console.log(currideology);
});


