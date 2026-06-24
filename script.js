let photos = [
"photo1.jpg",
"photo2.jpg",
"photo3.jpg",
"photo4.jpg",
"photo5.jpg",
"photo6.jpg",
"photo7.jpg",
"photo8.jpg",
"photo9.jpg",
"photo10.jpg",
];

let i = 0;

setInterval(function(){

    i = (i + 1) % photos.length;

    document.getElementById("slide").src = photos[i];

},3000);


window.onload = function() {
    setTimeout(() => {
    alert("💖 Welcome to your special surprise! 💖");
}, 2000);
    alert("🎉 Welcome KRISHNAMMA ❤️\n\nThis page is specially made only for you!");
}
confetti({
  particleCount: 150,
  spread: 100,
  origin: { y: 0.6 }
});
function showLetter(){

document.getElementById("letter").innerHTML = `

<h2>💌 A Letter For You 💌</h2>

<p>

Dear krishnaaaa,

Happy Birthday once again! ❤️

It's hard to believe that we first met during our intermediate days 👀🫠, and since then, our friendship has become one of the most valuable parts of my life🤍 We started as classmates and slowly became friends✨, but today you're much more than that—you are someone I trust🫶🏻

Thank you for all the memories😻 we've created together, the laughter we've shared, and the support you've given me during both good and difficult times 🥲 No matter how busy life gets or where our paths take us, I will always be grateful for the friendship we built🥺🫂

You are not just my best friend 🙂‍↔️ you are one of the reasons so many moments in my life are special 🤗Thank you for understanding 😊

I feel lucky that our paths crossed during intermediate and that our friendship has only grown stronger with time 🤌🫴🏻💗I hope we continue making amazing memories🤞 supporting each other 🤜🤛 and staying close for many years to come😍😘 *_LOVE YOU MORE AND MORE MY GURLLL❤️❤️❤️❤️❤️_*

Wishing you a very Happy Happierr Happisttt Birthdayy! 💖

Thank you for being such an important part of my life. You will always have a special place in my heart. 🌸✨ 🫶💕

Thank you for being part of my life.


</p>

`;

}

function showFinalMessage(){

document.getElementById("finalMessage").innerHTML = `

<h1>💖 One Last Thing... 💖</h1>

<h2>
Thank you for every smile, every memory,
and every moment we shared ❤️
</h2>

<p>
No matter where life takes us,
you will always have a special place in my heart 🌸
</p>

`;

}
let count = 5;

function startSurprise() {

    let timer = setInterval(function(){

        document.getElementById("countdown").innerHTML =
        "Opening surprise in " + count;

        count--;

        if(count < 0){
            clearInterval(timer);

            document.getElementById("start-screen").style.display = "none";
            document.getElementById("main-content").style.display = "block";
            document.getElementById("bgMusic").play();

            typeText(); // <-- ee line kothaga add chesam
            setInterval(() => {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: {
            x: Math.random(),
            y: Math.random() - 0.2
        }
    });
}, 3000);
        }

    },1000);

}
let text = "🎂 Make a wish before cutting the cake! 🎂";
let typingIndex = 0;

function typeText() {
    if (typingIndex < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(typingIndex);
        typingIndex++;
        setTimeout(typeText, 80);
    }
}
function cutCake() {
    let cake = document.getElementById("cake");
    let msg = document.getElementById("cakeMsg");

    cake.src = "cake2.png";

    msg.innerHTML = "🎉 Cake Cut Successfully! Happy Birthday 🎉";

    if (typeof confetti === "function") {
        confetti();
    }
}
function createHeart() {

    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 800);
setInterval(() => {
    let now = new Date();

    document.getElementById("clock").innerHTML =
        "🕒 " + now.toLocaleTimeString();
}, 1000);
let quotes = [
    "💖 Wishing you endless happiness!",
    "🎂 May all your dreams come true!",
    "🌸 Stay happy and keep smiling!",
    "✨ You deserve all the happiness in the world!"
];

setInterval(() => {
    let random = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerHTML = quotes[random];
}, 3000);
function megaSurprise() {

    for(let i=0; i<8; i++) {

        setTimeout(() => {

            confetti({
                particleCount: 200,
                spread: 100,
                origin: {
                    x: Math.random(),
                    y: Math.random()
                }
            });

        }, i * 500);
    }

    alert("💖 You Are Truly Special 💖");
}
function createFlower() {

    const flower = document.createElement("div");
    flower.classList.add("flower");
    flower.innerHTML = "🌸";

    flower.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(flower);

    setTimeout(() => {
        flower.remove();
    }, 8000);
}

setInterval(createFlower, 1000);
function secretMessage() {
    alert("💖 No matter what happens, you will always be special to me 💖");
}
function showEnding() {

    document.getElementById("endingScreen").style.display = "flex";

    confetti({
        particleCount: 300,
        spread: 150
    });
}
setTimeout(() => {
    document.getElementById("loader").style.display = "none";
}, 3000);