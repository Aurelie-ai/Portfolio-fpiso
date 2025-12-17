

document.addEventListener("DOMContentLoaded", () => {
    const ratio2 = 0.1;
    const options2 = {
      root: null,
      rootMargin: "0px",
      threshold: ratio2
    };
  
    const handleIntersect2 = function (entries, observer2) {
      entries.forEach(entry => {
        if (entry.intersectionRatio > ratio2) {
          entry.target.classList.add('reveal2-visible');
          observer2.unobserve(entry.target);
        }
      });
    };
  
    const observer2 = new IntersectionObserver(handleIntersect2, options2);
  
    const target2 = document.querySelectorAll('.reveal2').forEach(function (r) {
        observer2.observe(r);
    })
    if (target2) {
      observer2.observe(target2);
    }
  });





  document.querySelectorAll('a[href^="#grid"]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });




  






    const Navbar2 = document.querySelector(".navbar2")
    const MenuBurger2 = document.querySelector(".MenuBurger2")
    
    MenuBurger2.addEventListener("click", () => {
    Navbar2.classList.toggle("active");
    }   )    
    
    
    

    
       
    
    
    
   