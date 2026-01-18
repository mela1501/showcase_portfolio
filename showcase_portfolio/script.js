
/* ------------------ Resume button animation ------------------ */
// Shrinks the resume button slightly when clicked for a click effect
document.getElementById("resume-btn").addEventListener("click", function() {
    this.style.transform = "scale(0.95)";  // how much it will shrink
    setTimeout(() => {
        this.style.transform = "scale(1)"; // it will restore size after 100ms
    }, 100);
});
/* ------------------ Navigation bar shrink on scroll ------------------ */
  let lastScroll = 0;
  const nav = document.querySelector('.nav-bar');

  window.addEventListener('scroll', () => {
    const current = window.scrollY;

    if (current > lastScroll && current > 50) {
      // scrolling down to shrink
      nav.classList.add('shrink');
    } else {
      // scrolling up to grow back
      nav.classList.remove('shrink');
    }

    lastScroll = current;
  });
 


/* ------------------ Make project cards clickable ------------------ */
document.addEventListener('DOMContentLoaded', () => {
 
  document.querySelectorAll('.project-item').forEach(card => {
    // Click event on the whole card to make it fully clickable
    card.addEventListener('click', function(e) {
      
      if (e.target.tagName.toLowerCase() !== 'a') { // will ignore internal links
        const link = card.getAttribute('data-link');
        if (link) {
          window.location.href = link; // will go to project page
        }
      }
    });

     // will change cursor to pointer when hovering card
    card.style.cursor = 'pointer';
  });
});


/* ------------------ Infinite tape scrolling ------------------ */
function makeTapeInfinite(tapeSelector, speed = 1) {
  const tapes = document.querySelectorAll(tapeSelector);


  tapes.forEach(tape => {
    const text = tape.querySelector('.tape-text');
// Calculate how many clones needed to fill tape and extra for seamless scroll
    const textWidth = text.offsetWidth;
    const containerWidth = tape.offsetWidth;
    const repeatCount = Math.ceil(containerWidth / textWidth) + 2;
  // it will multiple the text multiple times
    for (let i = 0; i < repeatCount; i++) {
      const clone = text.cloneNode(true);
      tape.appendChild(clone);
    }

    let x = 0;

    function animate() {
      x -= speed;

      
      const children = tape.querySelectorAll('.tape-text');
      children.forEach((child, index) => {
        child.style.transform = `translateX(${x + index * textWidth}px)`;
      });

     
      if (x <= -textWidth) {
        x += textWidth;
      }

      requestAnimationFrame(animate);
    }

    animate();
  });
}

// will start tape animation
makeTapeInfinite('.tape', 1.5); 

const phrases = ["Design is simple thats why it so complicated~"];
let current = 0;
let index = 0;
let typingSpeed = 100;
let deletingSpeed = 50;
let isDeleting = false;


/* ------------------ Typing effect ------------------ */
const typedText = document.getElementById("typed-text");

function type() {
  const phrase = phrases[current];
  if (!isDeleting) { // it will start deleting after full phrase
    typedText.textContent = phrase.slice(0, index + 1);
    index++;
    if (index === phrase.length) {
      isDeleting = true;
      
      return;
    }
  } else {
    typedText.textContent = phrase.slice(0, index - 1);
    index--;
    if (index === 0) {
      isDeleting = false; // will delete and start again
      current = (current + 1) % phrases.length;
    }
  }
  setTimeout(type, isDeleting ? deletingSpeed : typingSpeed);
}

type();

/* ------------------ Project card 3D tilt  ------------------ */
document.querySelectorAll('.project-item').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;  

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
 // this calculates the tilt rotation
    const rotateX = ((y - centerY) / centerY) * 10; 
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
  });
  // it reset the tilt when mouse leaves
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
});
/* ------------------ Cursor trail effect ------------------ */

const numDots = 6;   // number of dots in the trail
const dots = [];


for (let i = 0; i < numDots; i++) {
  const dot = document.createElement('div');
  dot.classList.add('cursor-trail');// the style is defined in CSS
  document.body.appendChild(dot);
  dots.push({el: dot, x: 0, y: 0});
}

let mouseX = 0, mouseY = 0;
// Update mouse position
document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});
// Animate trail dots with delay
function animateDots() {
  let x = mouseX;
  let y = mouseY;

  dots.forEach(dot => {
    dot.el.style.transform = `translate(${x}px, ${y}px)`; //to movethe dot
      // it dfelays movement for trailing effect
    x = dot.x = dot.x + (mouseX - dot.x) * 0.25;
    y = dot.y = dot.y + (mouseY - dot.y) * 0.25;
  });

  requestAnimationFrame(animateDots);
}
// the animation starts

animateDots();



