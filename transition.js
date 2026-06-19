// ======================================
// PAGE TRANSITIONS
// ======================================

gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray("section").forEach(section=>{

gsap.from(section,{

opacity:0,

y:150,

duration:1.3,

ease:"power4.out",

scrollTrigger:{

trigger:section,

start:"top 80%",

toggleActions:"play none none reverse"

}

});

});

gsap.utils.toArray(".project-card").forEach(card=>{

gsap.from(card,{

opacity:0,

scale:.8,

y:60,

duration:1,

scrollTrigger:{

trigger:card,

start:"top 85%"

}

});

});

gsap.utils.toArray(".skill-card").forEach(card=>{

gsap.from(card,{

opacity:0,

rotationY:90,

duration:1,

scrollTrigger:{

trigger:card,

start:"top 85%"

}

});

});