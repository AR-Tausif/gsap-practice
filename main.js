window.addEventListener("DOMContentLoaded", (event)=>{
    console.log("hello")
    // practicin with delay calculated sum with duration based
    // gsap.to(".circle", {
    //     x: 500,
    //     y: 50,
    //     duration: 1.5,
    // })
    
    // gsap.from(".box", {
    //     x: 500,
    //     duration: 1.5,
    //     delay: 1
    // })

    // gsap.to(".circle2",{
    //     x:500,
    //     duration: 1.5,
    //     delay:3
    // })


    // practicing with timeline for the delay not need to calculating...
    let tl = gsap.timeline()
    tl.to(".circle", {
        x: 500,
        y: 50,
        duration: 1.5,
    })
    
    tl.from(".box", {
        x: 500,
        y: 50,
        duration: 1.5,
    }, "box")

    tl.to(".circle2",{
        x:500,
        duration: 1.5,
    })
    
    tl.from(".box2", {
        x:500,
        duration: 1.5
    }, "box")
})