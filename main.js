window.addEventListener("DOMContentLoaded", (event)=>{
    console.log("hello")
    gsap.to(".circle", {
        x: 500,
        y: 50,
        duration: 1.5,
    })
    
    gsap.from(".box", {
        x: 500,
        duration: 1.5,
        delay: 1
    })

    gsap.to(".circle2",{
        x:500,
        duration: 1.5,
        delay:3
    })
})