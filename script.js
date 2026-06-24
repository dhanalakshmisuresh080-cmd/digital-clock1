function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let greeting = "";

    if(hours >= 5 && hours < 12){
        greeting = "Good Morning";
    }
    else if(hours >= 12 && hours < 17){
        greeting = "Good Afternoon";
    }
    else{
        greeting = "Good Evening";
    }

    let ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours ? hours : 12;

    hours = String(hours).padStart(2,"0");
    minutes = String(minutes).padStart(2,"0");
    seconds = String(seconds).padStart(2,"0");

    document.getElementById("clock").innerHTML =
        `${hours}:${minutes}:${seconds} ${ampm}`;

    const days = [
        "Sunday","Monday","Tuesday",
        "Wednesday","Thursday","Friday","Saturday"
    ];

    const months = [
        "January","February","March","April",
        "May","June","July","August",
        "September","October","November","December"
    ];

    document.getElementById("day").innerHTML =
        days[now.getDay()];

    document.getElementById("date").innerHTML =
        `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;

    document.getElementById("greeting").innerHTML =
        greeting;
}

updateClock();
setInterval(updateClock,1000);