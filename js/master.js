let mainColor = localStorage.getItem("color-option");
let colorList = document.querySelectorAll(".color-list li");
let mainBackground = localStorage.getItem("background-option");
let boolBackground = true;
let clearBackground;
let changeImgLandingPage = 1;
let randomBackgroundOption = document.querySelectorAll(
  ".random-background span",
);
let navBullets = document.querySelector(".nav-bullets");
let navBulletsOption = document.querySelectorAll(".show-bullets span");
let showNavBullets = localStorage.getItem("nav-option");
let bullets = document.querySelectorAll(".nav-bullets .bullet");
let resetBtn = document.querySelector(".setting-box .reset");
let burgerMenu = document.querySelector(".burger-menu");
let links = document.querySelector(".container-links .links");
if (mainColor !== null) {
  document.querySelector("html").style.setProperty("--main-color", mainColor);
  for (let index = 0; index < colorList.length; index++) {
    colorList[index].classList.remove("active");
    if (colorList[index].dataset.color === mainColor) {
      colorList[index].classList.add("active");
    }
  }
}
if (mainBackground !== null) {
  for (let index = 0; index < randomBackgroundOption.length; index++) {
    randomBackgroundOption[index].classList.remove("active");
  }
  if (mainBackground === "true") {
    document
      .querySelector(".random-background span.yes")
      .classList.add("active");
    boolBackground = true;
  } else {
    document
      .querySelector(".random-background span.no")
      .classList.add("active");
    boolBackground = false;
  }
}

if (showNavBullets !== null) {
  for (let index = 0; index < navBulletsOption.length; index++) {
    navBulletsOption[index].classList.remove("active");
  }
  if (showNavBullets === "true") {
    document.querySelector(".show-bullets span.yes").classList.add("active");
  } else {
    document.querySelector(".show-bullets span.no").classList.add("active");
    navBullets.style.display = "none";
  }
}

// toggle setting gear
let gear = document.querySelector(".gear");
let gearIcon = document.querySelector(".gear i");
let settingBox = document.querySelector(".setting-box");
function toggleSettingGear() {
  gearIcon.classList.toggle("fa-spin");
  settingBox.classList.toggle("is-open");
}
gear.addEventListener("click", toggleSettingGear);

// switch color

for (let index = 0; index < colorList.length; index++) {
  colorList[index].style.backgroundColor = colorList[index].dataset.color;

  colorList[index].addEventListener("click", (e) => {
    document
      .querySelector("html")
      .style.setProperty("--main-color", e.target.dataset.color);
    localStorage.setItem("color-option", e.target.dataset.color);
    for (let index = 0; index < colorList.length; index++) {
      colorList[index].classList.remove("active");
    }
    e.target.classList.add("active");
  });
}

// switch random background option

for (let index = 0; index < randomBackgroundOption.length; index++) {
  randomBackgroundOption[index].addEventListener("click", (e) => {
    for (let index = 0; index < randomBackgroundOption.length; index++) {
      randomBackgroundOption[index].classList.remove("active");
    }
    e.target.classList.add("active");
    if (e.target.dataset.background == "yes") {
      boolBackground = true;
      funChangeLandingPage();
      localStorage.setItem("background-option", boolBackground);
    } else {
      boolBackground = false;
      clearInterval(clearBackground);
      localStorage.setItem("background-option", boolBackground);
    }
  });
}
// navBulletsOption
for (let index = 0; index < navBulletsOption.length; index++) {
  navBulletsOption[index].addEventListener("click", (e) => {
    for (let index = 0; index < navBulletsOption.length; index++) {
      navBulletsOption[index].classList.remove("active");
    }
    e.target.classList.add("active");
    if (e.target.dataset.bullets === "yes") {
      navBullets.style.display = "block";
      localStorage.setItem("nav-option", true);
    } else {
      navBullets.style.display = "none";
      localStorage.setItem("nav-option", false);
    }
  });
}
// reset btn
resetBtn.addEventListener("click", () => {
  localStorage.clear();
  window.location.reload();
});
// change landing page
let landingPage = document.querySelector(".landing-page");
function funChangeLandingPage() {
  if (boolBackground) {
    clearBackground = setInterval(() => {
      landingPage.style.backgroundImage = `url("../imgs/0${changeImgLandingPage}.jpg")`;
      changeImgLandingPage++;
      if (changeImgLandingPage == 6) {
        changeImgLandingPage = 1;
      }
    }, 10000);
  }
}
funChangeLandingPage();
// select skills
let ourSkiils = document.querySelector(".our-skiils");
// console.log(ourSkiils.offsetTop);
let spansProgress = document.querySelectorAll(".skill-progress span");
window.onscroll = () => {
  if (window.scrollY >= ourSkiils.offsetTop - 300) {
    for (let index = 0; index < spansProgress.length; index++) {
      spansProgress[index].style.width = spansProgress[index].dataset.progress;
    }
  }
};

//start nav bullets
for (let index = 0; index < bullets.length; index++) {
  bullets[index].addEventListener("click", (e) => {
    document.querySelector(e.target.dataset.section).scrollIntoView({
      behavior: "smooth",
    });
  });
}
//end nav bullets
// start popup box

let imgsGallery = document.querySelectorAll(".box-gallery img");
for (let index = 0; index < imgsGallery.length; index++) {
  imgsGallery[index].addEventListener("click", function (e) {
    let popupOverlay = document.createElement("div");
    popupOverlay.classList.add("popup-overlay");

    document.body.appendChild(popupOverlay);
    popupOverlay.addEventListener("click", () => {
      popupOverlay.remove();
    });
    let popupBox = document.createElement("div");
    popupBox.classList.add("popup-box");
    popupOverlay.appendChild(popupBox);
    if (e.target.alt !== null && e.target.alt !== "") {
      console.log(e.target.alt);
      let headPoup = document.createElement("h3");
      headPoup.classList.add("head-poup");
      headPoup.textContent = e.target.alt;
      popupBox.appendChild(headPoup);
    }

    let popupImg = document.createElement("img");
    popupImg.src = e.target.src;
    popupImg.classList.add("popup-img");

    popupBox.appendChild(popupImg);
  });
}
// end popup box
// start burger menu

burgerMenu.addEventListener("click", (e) => {
  e.stopPropagation();
  burgerMenu.classList.toggle("arrow-active");
  links.classList.toggle("open");
});
links.addEventListener("click", (e) => {
  e.stopPropagation();
});
document.addEventListener("click", (e) => {
  if (e.target !== burgerMenu && e.target !== links) {
    if (burgerMenu.classList.contains("arrow-active")) {
      burgerMenu.classList.remove("arrow-active");
      links.classList.remove("open");
    }
  }
});

// end burger menu
