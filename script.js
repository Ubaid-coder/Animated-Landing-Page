gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const smoother = ScrollSmoother.create({
    wrapper: "#smooth-wrapper",
    content: "#smooth-content",
    smooth: 2.5,
    smoothTouch: 0.1,
    effects: true
});

const tl = gsap.timeline();

tl.to(".page1", {
    background: "#0044aa",
    color: "white",
    delay: 0.5,
    duration: 1
}, 's')
    .to("#bgVideo", {
        top: "0%",
        clipPath: "inset(0%,0%,0%,0%)"
    }, 's')
    .to(".one .left h1, .one .left p", {
        duration: 1,
        delay: 0.7,
        top: "0",
        left: "0"
    }, 's')
    .to("a", {
        color: '#ffff',
        delay: 0.7
    }, 's')
    .from("#lastText, .two .left ", {
        delay: 0.7,
        top: 400,
        opacity: 0,
        duration: 1
    }, 's')
    .to(".one .right, .two .right", {
        delay: 0.8,
        left: "0%",
        duration: 1,
        opacity: 1
    }, 's')

const tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: ".page1",
        start: "20% 20%",
        end: "150% 20%",
        // markers: true,
        scrub: true,
        pin: true
    }
})

tl2.to(".nextPage", {
    transform: "translate(-50%, -50%)"
}, 's')
tl2.from(".nextPage .top h1", {
    delay: 0.3,
    left: "33%",
    top: "25%"
}, 's')
tl2.from("#textContent", {
    delay: 0.3,
    top: '120%',
    left: '-25%',
}, 's')
tl2.from("#left img", {
    delay: 0.3,
    width: '10rem',
    height: '10rem',
    top: '-10%',
    rotate: '-22deg',
    borderRadius: "10px"
}, 's')
tl2.from("#right img", {
    delay: 0.3,
    width: '10rem',
    height: '10rem',
    rotate: '-22deg',
    borderRadius: "10px",
    top: '15%',
    left: ' 25%'
}, 's')
tl2.from(" #firstImage , #secondImage", {
    delay: 0.3,
    top: "50%",
    borderRadius: '10px',
    width: '10rem',
    height: '10rem'
}, 's')
    .set("#left, #right", {
        overflow: "hidden"
    })

tl2.to({}, { duration: 0.2 }, "+=0")


const tl3 = gsap.timeline({
    scrollTrigger:{
        trigger: '.page2',
        start: "23% 20%",
        end: "280% 20%",
        scrub: true,
        pin: true
    }
})

tl3.to(".page2 .slider",{
    left:"-120%"
})