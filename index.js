let menuBtn = document.getElementById("menuBtn");
let sidebar = document.getElementById("sidebar");
let closeBtn = document.getElementById("closeBtn");
let overlay = document.getElementById("overlay");




menuBtn.addEventListener("click", () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
});

closeBtn.addEventListener("click", closeSidebar);
overlay.addEventListener("click", closeSidebar);

function closeSidebar() {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
};

let btn = document.getElementById("dv");
btn.addEventListener("click", ()=>{
    // console.log("helloworld");
    sidebar.classList.remove("active");


});


