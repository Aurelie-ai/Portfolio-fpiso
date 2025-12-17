



const form = document.querySelector("form");
const InputTypePrenom = document.getElementById("prenom");
const InputTypeMail = document.getElementById("mail");
const InputTypeMessage = document.getElementById("message");

let Prenom = "";
let Mail = "";
let Message = "";

InputTypePrenom.addEventListener("input", (e) => {
  Prenom = e.target.value;
  console.log(Prenom);
})

InputTypeMail.addEventListener("input", (e) => {
  Mail = e.target.value;
  console.log(Mail);
})

InputTypeMessage.addEventListener("input", (e) => {
  Message = e.target.value;
  console.log(Message);
})



form.addEventListener("submit", (e)=> {
    e.preventDefault();
    


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(Mail)) {
        alert("Veuillez entrer une adresse email valide !");
        return; 
      }
      form.reset();

      alert("Le formulaire a été envoyé avec succès !");
     
})











document.addEventListener("DOMContentLoaded", () => {
    const ratio = 0.1;
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: ratio
    };
  
    const handleIntersect = function (entries, observer) {
      entries.forEach(entry => {
        if (entry.intersectionRatio > ratio) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    };
  
    const observer = new IntersectionObserver(handleIntersect, options);
  
    const target = document.querySelectorAll('.reveal').forEach(function (r) {
        observer.observe(r);
    })
    if (target) {
      observer.observe(target);
    }
  });



  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });










const Navbar = document.querySelector(".navbar")
const MenuBurger = document.querySelector(".MenuBurger")

MenuBurger.addEventListener("click", () => {
Navbar.classList.toggle("active");
}   )    



   






  









  











