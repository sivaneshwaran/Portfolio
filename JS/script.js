gsap.registerPlugin(ScrollTrigger);

// Variables for Header
const header = document.querySelector(".intro");
const toggleBtn = document.querySelector(".toggle-btn");
const toggleIcon = document.querySelector(".toggleIcon");
const sidebar = document.querySelector(".sidebar");
const sidebar_btn = document.querySelectorAll("#sidebar-btn");
var sidebar_active = false;
// Variables for Hero section
const main_box = document.querySelector(".home-box");
const download = document.querySelector(".download-btn");
// Varibales for project section
const projects = document.querySelector(".projects");
const textBox_1 = document.querySelector(".textBox-1");
const videoBox_1 = document.querySelector(".videoBox-1");
const textBox_2 = document.querySelector(".textBox-2");
const videoBox_2 = document.querySelector(".videoBox-2");
// Variables for Education and experience
const education = document.querySelector(".education");
const institution = document.querySelector(".institution");
const college = document.querySelector(".college");
const experience = document.querySelector(".experience");
const pvr = document.querySelector(".pvr");
const chola = document.querySelector(".chola");
// Variables for footer section
const behance = document.querySelector(".be");
const figma = document.querySelector(".figma");
const whatsapp = document.querySelector(".whatsapp");
// Variables for Srollspy effect
const menubtns = document.querySelectorAll(".menu-btn");
const sections = document.querySelectorAll(".section");

// Scrollspy effect
window.addEventListener( "scroll", () => {
    var current = " ";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop
        // console.log(`${section.id} = ${sectionTop}`)
        // console.log(`scrollY = ${window.scrollY}`)
        if(window.scrollY >= sectionTop - 60){
            current = section.getAttribute("id");
        }
    });

    menubtns.forEach((menubtn) => {
        if(menubtn.getAttribute("href") !== `#${current}`){
            menubtn.classList.remove("active-btn")
        }else if(menubtn.getAttribute("href") === `#${current}`){
            menubtn.classList.add("active-btn")

        }
    })
})

// Nav bar hidding script
var lastScrollTop = 0;

// Nav action listner for hiding 
window.addEventListener("scroll",()=>{
    var scrollVal = window.pageYOffset || document.documentElement.scrollTop;
    if(scrollVal > lastScrollTop){
        if(!sidebar_active){
            header.style.transform = "translateY(-16vh)";
        }
    }else if(scrollVal < lastScrollTop){
            header.style.transform = "translateY(0)";
    }
    
    lastScrollTop = scrollVal <= 0? 0:scrollVal;
});

// Hero section ScrollTrigger animation
gsap.to(main_box, {
    scrollTrigger:{
        trigger: main_box,
        start: "96% 100%",
        end: "bottom 40%",
        pin: true,
        scrub: true,
        // markers:true
    },
    scale: 0.7,
    opacity: 0
});

// Morphing animation for download button for resume
function morph(){
    gsap.to("#download-path", {duration:1, morphSVG:"#tick-path", ease:"power.out"});
    download.setAttribute("disabled", "");
    download.style.transform = "scaleX(1.1)";
    download.style.opacity = 0;
    setTimeout(()=>{
        download.innerHTML ="Resume Downloaded";
        download.style.opacity=1;
        download.style.transform = "scaleX(1)";
    },500);

}

download.addEventListener("click", morph);


// Project I animation
// Pro-I text
gsap.from(textBox_1, {
    scrollTrigger:{
        trigger: ".pro-1",
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: true,
        
    },
    xPercent: -100,
    // delay: 1
});
// Pro-I Video
gsap.from(videoBox_1, {
    scrollTrigger:{
        trigger: ".pro-1",
        start: "top top",
        end: "bottom -40",
        scrub: true,
    },
    xPercent: 120
});

// Project II animation
// Pro-II text
gsap.from(textBox_2, {
    scrollTrigger:{
        trigger: ".pro-2",
        start: "top top",
        end: "bottom -20",
        scrub: true,
        pin: true
    },
    xPercent: 100
});
// Pro-II Video
gsap.from(videoBox_2, {
    scrollTrigger:{
        trigger: ".pro-2",
        start: "top top",
        end: "bottom -20",
        scrub: true,
    },
    xPercent: -120
});

// Menu tween for Menu icon rotation
const menuTween = gsap.to(toggleIcon, {rotation:180, duration:1, repeat: 0});

// Menu bar toggle button 
function toggle_click(){
    sidebar.classList.toggle("active");
    sidebar_btn.forEach((element, index) => {
        setTimeout(()=>{
            element.classList.toggle("animate__slideInUp");
            element.style.visibility = "visible";
        }, index * 100);
    });

    if(toggleIcon.getAttribute("src") === "images/menu-svgrepo-com.svg"){
        toggleIcon.setAttribute("src","images/cancel-svgrepo-com (white).svg");  
        menuTween.restart();
    // Sidebar active status
        sidebar_active = true;

        sidebar_btn.forEach((element)=>{
            element.style.visibility = "hidden";
        });

    }else{
        toggleIcon.setAttribute("src","images/menu-svgrepo-com.svg");
    // Sidebar active status
        sidebar_active = false;
    };
};  

toggleBtn.addEventListener("click", toggle_click);

// Education and Experience animation
const zoom = (element)=>{
    gsap.from(element, {
        scrollTrigger:{
            trigger: element,
            start: "20% bottom",
            end: "top center",
            scrub: true,
        },
        scale:0.7, 
        easing:"elastic.out"
    });
};

zoom(institution);
zoom(college);
zoom(pvr);
zoom(chola);

// Footer Script
// Icon change for behance
behance.addEventListener("mouseenter", ()=>{
    behance.setAttribute("src", "images/SVG/Behance Blue.svg");
    
});
behance.addEventListener("mouseleave", ()=>{
    behance.setAttribute("src", "images/SVG/Behance white.svg");
});

// Icon change for Figma
figma.addEventListener("mouseenter", ()=>{
    figma.setAttribute("src", "images/SVG/Figma color.svg");
    
});
figma.addEventListener("mouseleave", ()=>{
    figma.setAttribute("src", "images/SVG/Figma white.svg");
});

// Icon change for whatsapp
whatsapp.addEventListener("mouseenter", ()=>{
    whatsapp.setAttribute("src", "images/SVG/Whatsapp green.svg");
    
});
whatsapp.addEventListener("mouseleave", ()=>{
    whatsapp.setAttribute("src", "images/SVG/Whatsapp white.svg");
});
