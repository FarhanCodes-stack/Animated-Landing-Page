let tl = gsap.timeline({
    repeat: -1, // Repeat forever
    repeatDelay: 1, // Optional: delay between each loop
    defaults: { ease: "expo.inOut", duration: 2 }
});

tl.to(".imagecontainer", {
    width: "100%",
    stagger: 2
}, 0) // start at time 0

.to(".text h1", {
    top: 0,
    stagger: 2
}, 0) // also start at 0 to sync

.to(".text h1", {
    top: "-100%",
    stagger: 2
}, 2); // start after previous animations (after 2s)
