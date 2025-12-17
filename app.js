
//Function 1 for locoMotive scrolltriger code pen It is link with function 3 page 2 animation

function locoScroll(){
  gsap.registerPlugin(ScrollTrigger);

// locomotive init
const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});

// tell ScrollTrigger to use locomotive scroll
locoScroll.on("scroll", ScrollTrigger.update);

ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length
      ? locoScroll.scrollTo(value, { duration: 0, disableLerp: true })
      : locoScroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight
    };
  }
});

// refresh on resize
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
ScrollTrigger.refresh();

}

locoScroll();

//Function 2 for cursor effact

function cursorEffect(){
    let pageContant = document.querySelector("#pageContant");
let cursor = document.querySelector("#cursor");

pageContant.addEventListener("mousemove", (dets) =>{
    // cursor.style.left = dets.x+"px";
    // cursor.style.top = dets.y+"px";

    gsap.to(cursor,{
        x:dets.x,
        y:dets.y
    })
    
})

pageContant.addEventListener("mouseenter", () =>{
    gsap.to(cursor,{
        // scale:1,
        opacity:1
        
    }) 
})
pageContant.addEventListener("mouseleave", () =>{
   gsap.to(cursor,{
        // scale:0,
        opacity:0
    }) 
})
}
cursorEffect();


//Function 3 for page 2 Animation

function page2Animation(){
  gsap.from(".text", {
  y: 120,
  opacity: 0,
  stagger: 0.3,
  duration: 1,
  scrollTrigger: {
    trigger: "#page2",
    scroller: "#main",   // 🔥 REQUIRED
    start: "top 70%",
    end: "top 40%",
    scrub: 8,
    // markers: true       // remove later
  }
});
}
page2Animation();



let tl = gsap.timeline()

tl.from("#pageContant h1 span",{
  y:-100,
  opacity:0,
  stagger:0.2,
})



let tll = gsap.timeline()

tll.from(".footer-bottom h1 span",{
  x:100,
  opacity:0,
  stagger:0.5,
})