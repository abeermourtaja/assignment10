// ^ Write your JavaScript code here
var navLinks=document.querySelectorAll(".nav-links a");
var sections =document.getElementsByTagName("section");
var themeBtn=document.getElementById("theme-toggle-button");
var sidebarBtn=document.getElementById("settings-toggle");
var sidebarSetting=document.getElementById("settings-sidebar");
var closeSidebarBtn=document.getElementById("close-settings");
var alexandriaFontBtn=document.getElementById("alexandria");
var tajawalFontBtn=document.getElementById("tajawal");
var cairoFontBtn=document.getElementById("cairo");
var resetBtn=document.getElementById("reset-settings");
var themeColorGridBtns=document.querySelectorAll("#theme-colors-grid button");
var portofolioFilters=document.querySelectorAll("#portfolio-filters button");
var portofolioItem=document.querySelectorAll("#portfolio-grid .portfolio-item ");
var scrollToUp=document.getElementById("scroll-to-top");
var cardCarousel=document.querySelectorAll("#testimonials-carousel .testimonial-card");
var nextCarousel=document.getElementById("next-testimonial");
var previousCarousel=document.getElementById("prev-testimonial");
var indicators=document.querySelectorAll(".carousel-indicator");
// theme code
loadTheme();
loadFont();
loadColorTheme();

function changeTheme(){
    if(document.documentElement.classList.contains("dark")){
        document.documentElement.classList.remove("dark")
        localStorage.setItem("theme","light");
    }else{
        document.documentElement.classList.add("dark")
        localStorage.setItem("theme","dark");
    }
}
function loadTheme(){
    if(localStorage.getItem("theme")=="light"){
        document.documentElement.classList.remove("dark");
    }else{
        document.documentElement.classList.add("dark");
    }
}
//navbar active class
function removeActive(){
    for(var i=0;i<navLinks.length;i++){
        navLinks[i].classList.remove("active");
    }
}
sidebarBtn.addEventListener("click",openSidebar);
var currentSection="";
window.addEventListener("scroll",function(){
    for(let i=0;i<sections.length;i++){
        if(scrollY >= sections[i].offsetTop-90){
            currentSection=sections[i].id;
        }
    }
    for(let i=0;i<navLinks.length;i++){
        if(navLinks[i].getAttribute("href")==`#${currentSection}`){
            removeActive();
            navLinks[i].classList.add("active");
        }
    }
});

//sidebar settings

function openSidebar(){
    sidebarSetting.classList.remove("translate-x-full");
    sidebarSetting.ariaHidden="false";
    sidebarBtn.style.cssText=`margin-right:320px;`;
}
themeBtn.addEventListener("click",changeTheme);
closeSidebarBtn.addEventListener("click",function(){
    sidebarSetting.classList.add("translate-x-full");
    sidebarBtn.style.cssText=`margin-right:0px;`;
});
//font settings 

alexandriaFontBtn.addEventListener("click",function(){
    localStorage.setItem("font","font-alexandria");
    alexandriaFontBtn.classList.add("active");
    tajawalFontBtn.classList.remove("active");
    cairoFontBtn.classList.remove("active");
    document.body.classList.remove("font-tajawal","font-cario");
    document.body.classList.add("font-alexandria");
});
tajawalFontBtn.addEventListener("click",function(){
    localStorage.setItem("font","font-tajawal");
    tajawalFontBtn.classList.add("active");
    cairoFontBtn.classList.remove("active");
    alexandriaFontBtn.classList.remove("active");
    document.body.classList.remove("font-alexandria","font-cairo");
    document.body.classList.add("font-tajawal");
});
cairoFontBtn.addEventListener("click",function(){
    cairoFontBtn.classList.add("active");
    localStorage.setItem("font","font-cairo");
    tajawalFontBtn.classList.remove("active");
    alexandriaFontBtn.classList.remove("active");
    document.body.classList.remove("font-tajawal","font-alexandria");
    document.body.classList.add("font-cairo");
})
resetBtn.addEventListener("click",function(){
    document.body.classList.remove("font-alexandria","font-cairo");
    document.body.classList.add("font-tajawal");
    tajawalFontBtn.classList.add("active");
    alexandriaFontBtn.classList.remove("active");
    cairoFontBtn.classList.remove("active");
    sidebarSetting.classList.add("translate-x-full");
    sidebarBtn.style.cssText=`margin-right:0px;`;
    document.documentElement.style.setProperty('--color-primary',"#6366f1");
    document.documentElement.style.setProperty('--color-secondary',"#8b5cf6");
    themeColorGridBtns.forEach(function(b){
        b.classList.remove( "ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900")
    })
    themeColorGridBtns[0].classList.add( "ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900")


});
function loadFont(){
    const font=localStorage.getItem("font");
    document.body.classList.remove("font-alexandria","font-cairo","font-tajawal");
    document.body.classList.add(font);
    alexandriaFontBtn.classList.toggle("active", font === "font-alexandria");
    tajawalFontBtn.classList.toggle("active", font === "font-tajawal");
    cairoFontBtn.classList.toggle("active", font === "font-cairo");
}
function loadColorTheme(){
    const primary=localStorage.getItem("primaryColor");
    const secondary=localStorage.getItem("secondaryColor");
    const accent=localStorage.getItem("accentColor");
    document.documentElement.style.setProperty('--color-primary',primary);
    document.documentElement.style.setProperty('--color-secondary',secondary);
    document.documentElement.style.setProperty('--accent-secondary',accent);
    themeColorGridBtns.forEach(function(b){
        b.classList.remove( "ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900")
        if(b.dataset.primary==primary){
            b.classList.add( "ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900")

        }
    });
    
}
// color theme settings
themeColorGridBtns.forEach(function(btn){
    btn.addEventListener("click",function(){
        let primary=btn.dataset.primary;
        let secondary=btn.dataset.secondary;
        let accent=btn.dataset.accent;
        localStorage.setItem("primaryColor",primary);
        localStorage.setItem("secondaryColor",secondary);
        localStorage.setItem("accentColor",accent);
        console.log(primary,secondary);
        document.documentElement.style.setProperty('--color-primary',primary);
        document.documentElement.style.setProperty('--color-secondary',secondary);
        document.documentElement.style.setProperty('--color-accent',accent);
        themeColorGridBtns.forEach(function(b){
            b.classList.remove( "ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900")
        });
        btn.classList.add( "ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900")
    })
});
portofolioFilters.forEach(function(filter){
    filter.addEventListener("click",function(){
        portofolioFilters.forEach(btn => btn.style.cssText=`background-color:white !important; color:#45556c !important;`);
        filter.style.cssText=`color:white; background-color:var(--color-primary);`;
        portofolioItem.forEach(function(item){
            if(item.dataset.category==filter.dataset.filter || filter.dataset.filter==="all"){
                item.style.display="block";
            }else{
                item.style.display="none";
            }
        });
    });
});
// scroll up button
window.addEventListener("scroll",function(){
    if(window.scrollY<=500){
        scrollToUp.classList.add("invisible","opacity-0");
    }
    else{
        scrollToUp.classList.remove("invisible","opacity-0");
    }
});
scrollToUp.addEventListener("click",function(){
    window.scrollTo({
        top:0,
        behavior:"smooth",
    })
});
// Carousel
var currentIndex=0;
function slideCards(){
    cardCarousel[currentIndex].scrollIntoView({behavior:"smooth",inline:"start"})
    indicators.forEach(ind => ind.style.backgroundColor="#45556c");
    indicators[currentIndex].style.backgroundColor="#90a1b9";
}
nextCarousel.addEventListener("click",function(){
    currentIndex++;
    if(currentIndex>=cardCarousel.length){
        currentIndex=0;
    }
    slideCards();
})
previousCarousel.addEventListener("click",function(){
    currentIndex--;
    if(currentIndex<0){
        currentIndex = cardCarousel.length - 1;
    }
    slideCards();
})
indicators.forEach(function(indicator){
    indicator.addEventListener("click", function(){
        currentIndex = Number(indicator.dataset.index);
        slideCards();
    });
});

