import loadHome from "./Home";
import loadMenu from "./menu";
import loadContact from "./contact";
import "./style.css";


function clearContent() {
    const content = document.getElementById('content');
    content.innerHTML = '';

}
document.addEventListener("DOMContentLoaded", () => {
    loadHome();


   const homeBtn = document.getElementById('home-btn');
   const menuBtn = document.getElementById('menu-btn');
   const contactBtn = document.getElementById('contact-btn');

    homeBtn.addEventListener('click', () => {
       clearContent();
       loadHome();
    });

    menuBtn.addEventListener('click', () => {
      clearContent();
      loadMenu();
    });

    contactBtn.addEventListener('click', () => {
        clearContent();
        loadContact();
    });

});

