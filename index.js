let homeCount = document.getElementById("home-score");
let guestCount = document.getElementById("guest-score");
function addHome(count){
    homeCount.innerText = String(Number(homeCount.innerText) + count);
}
function addGuest(count){
    guestCount.innerText = String(Number(guestCount.innerText) + count);
}