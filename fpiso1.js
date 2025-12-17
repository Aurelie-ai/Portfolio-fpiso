

document.addEventListener("DOMContentLoaded", () => {
    const ratio1 = 0.1;
    const options1 = {
      root: null,
      rootMargin: "0px",
      threshold: ratio1
    };
  
    const handleIntersect1 = function (entries, observer1) {
      entries.forEach(entry => {
        if (entry.intersectionRatio > ratio1) {
          entry.target.classList.add('reveal1-visible');
          observer1.unobserve(entry.target);
        }
      });
    };
  
    const observer1 = new IntersectionObserver(handleIntersect1, options1);
  
    const target1 = document.querySelectorAll('.reveal1').forEach(function (r) {
        observer1.observe(r);
    })
    if (target1) {
      observer1.observe(target1);
    }
  });











    const Navbar1 = document.querySelector(".navbar1")
    const MenuBurger1 = document.querySelector(".MenuBurger1")
    
    MenuBurger1.addEventListener("click", () => {
    Navbar1.classList.toggle("active");
    }   )    
    
  
    
       
    
    
    
   