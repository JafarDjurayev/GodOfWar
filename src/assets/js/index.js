import "../styles/reset.scss";
import "../styles/styles.scss";
import Swiper from "swiper";
import 'swiper/css/navigation';
import 'swiper/css';
import 'swiper/css/navigation';
import { languages } from "./language";



let isPlay = false;

const checkboxes = {
  requirements: ["minimum", "recommended"],
  versions: ["standard", "limited"],
}
const classes = {
  opened: 'opened',
  hidden: 'hidden',
  active: 'active'
}
const values = [
  {
    price: 19.99,
    title: "Standard Edition",
  },
  {
    price: 18.99,
    title: "Standard Edition",
  },
  {
    price: 29.99,
    title: "Deluxe Edition",
  },
];


const language = document.querySelectorAll('.language');
const sections = document.querySelectorAll('.section');
const checkBox = document.querySelectorAll('.checkbox');
const menuLink = document.querySelectorAll('.menu-link');
const header = document.querySelector('.header');
const menuButton = document.querySelector('.header-menu__button');
const video = document.getElementById('video');
const videoButton = document.querySelector('.video-btn');
const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const modalTitle = document.querySelector(".modal-version");
const modalPrice = document.querySelector(".modal-total__price");
const modalClose = document.querySelector(".modal-close");
const buyButton = document.querySelectorAll(".buy-button");


const toggleMenu = () => header.classList.toggle(classes.opened);

const scrollToSection = (e) => {
  e.preventDefault();
  const href = e.currentTarget.getAttribute('href');

  if (!href && !href.startsWith("#")) return;

  const section = href.slice(1);
   const top = document.getElementById(section)?.offsetTop || 0;
   window.scrollTo({ top, behavior: 'smooth' });
 };



const formatValue = (value) => (value < 10 ? `0${value}` : value);


const getTimerValues = (diff) => {
  return {
    seconds: diff / 1000 % 60,
    minutes: diff / (1000 * 60) % 60,
    hours: diff / (1000 * 3600) % 24,
    days: diff / (1000 * 3600 * 24) % 30,
    month: diff / (1000 * 3600 * 24 * 30) % 12,
  }
}

const startTimer = (date) => {
  setInterval(() => {
    const diff = new Date(date).getTime() - new Date().getTime();
    const values = getTimerValues(diff);


    Object.entries(values).forEach(([key, value]) => {
      const timerValue = document.getElementById(key);

      timerValue.innerText = formatValue(Math.floor(value));

    });

  }, 1000);
}


const handleVideo = ({ target }) => {
  const info = target.parentElement;

  isPlay = !isPlay;
  info.classList.toggle(classes.hidden, isPlay);
  target.innerText = isPlay ? "Pause" : "Play";
  isPlay ? video.play() : video.pause();
}

const handleCheckbox = ({ currentTarget: { checked, name } }) => {
  const { active } = classes;
  const value = checkboxes[name][Number(checked)];
  const list = document.getElementById(value);
  const tabs = document.querySelectorAll(`[data-${name}]`);
  const siblings = list.parentElement.children;

  for (const item of siblings) item.classList.remove(active);
  
  for (const tab of tabs) {
    tab.classList.remove(active);
    tab.dataset[name] === value && tab.classList.add(active);
  }

  list.classList.add(active);
};


const initSlider = () => {
  new Swiper(".swiper", {
    loop: true,
    slidesPerView: 3,
    spaceBetween: 20,
    initialSlide: 2,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
};

const handleScroll = () => {
  const { scrollY: y, innerHeight: h } = window;
  sections.forEach((section) => {
    if (y > section.offsetTop - h / 1.5) section.classList.remove(classes.hidden);
  })
};

const setTexts = () => {
  const lang = localStorage.getItem('lang') || 'en';
  const content = languages[lang];
  Object.entries(content).forEach(([key, value]) => {
    const items = document.querySelectorAll(`[data-text="${key}"]`)
    items.forEach((item) => {
      item.innerText = value;
    })
  })
}

const toggleLang = ({ target }) => {
  const { lang } = target.dataset;
  if (!lang) return;
  localStorage.setItem('lang', lang);
  setTexts();
}

const handleBuyButton = ({ currentTarget: target }) => {
  const { value } = target.dataset;

  if (!value) return;

  const { price, title } = values[value];

  modalTitle.innerText = title;
  modalPrice.innerText = `${price}$`;
  modal.classList.add(classes.opened);
  overlay.classList.add(classes.opened);
};

const closeModal = () => {
  modal.classList.remove(classes.opened);
  overlay.classList.remove(classes.opened);
};

setTexts();
initSlider();
startTimer("December  30, 2025 00:00:00");
window.addEventListener('scroll', handleScroll);
menuButton.addEventListener('click', toggleMenu);
menuLink.forEach((link) => link.addEventListener('click', scrollToSection));
checkBox.forEach((box) => box.addEventListener('click', handleCheckbox));
videoButton.addEventListener('click', handleVideo);
language.forEach((lang) => lang.addEventListener('click', toggleLang));
modalClose.addEventListener("click", closeModal);
buyButton.forEach((btn) => btn.addEventListener("click", handleBuyButton));


