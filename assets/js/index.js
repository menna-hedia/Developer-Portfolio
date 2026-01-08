// ^ Write your JavaScript code here

//1
var sections = document.querySelectorAll("section");
var navLinks = document.querySelectorAll("nav a");

function scrollSpy() {
    var activeSection;

    for (var i = 0; i < sections.length; i++) {
        if (window.scrollY >= sections[i].offsetTop - 100) {
            activeSection = sections[i].getAttribute("id");
        }
    };

    for (var i = 0; i < navLinks.length; i++) {
        if (navLinks[i].getAttribute("href") == `#${activeSection}`) {
            navLinks[i].classList.add("active");
        } else {
            navLinks[i].classList.remove("active");
        }
    }
    updateNavColors();  
};

window.addEventListener("scroll", scrollSpy);
scrollSpy();

//2
var themeBtn = document.querySelector("#theme-toggle-button");
var theme = document.querySelector("html");
themeBtn.addEventListener("click", function () {
    theme.classList.toggle("dark");
});

//3
var filters = document.querySelectorAll("#portfolio-filters button");
var projects = document.querySelectorAll(".portfolio-item");

for (let i = 0; i < filters.length; i++) {
    filters[i].addEventListener("click", function () {

        for (let j = 0; j < filters.length; j++) {
            filters[j].classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50");
            filters[j].classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "hover:bg-slate-100", "dark:hover:bg-slate-700", "border", "border-slate-300", "dark:border-slate-700");
        }
        filters[i].classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50");
        filters[i].classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "hover:bg-slate-100", "dark:hover:bg-slate-700", "border", "border-slate-300", "dark:border-slate-700");

        for (let x = 0; x < projects.length; x++) {
            projects[x].style.transition = "opacity 0.3s, transform 0.3s";
            projects[x].style.opacity = "0";
            projects[x].style.transform = "scale(0.8)";
            setTimeout(() => {
                projects[x].style.display = "none";
            }, 300);
        }

        setTimeout(() => {
            var filteredProjects = [];

            if (filters[i].getAttribute("data-filter") === "all") {
                filteredProjects = Array.from(projects);
            } else {
                for (let x = 0; x < projects.length; x++) {
                    if (filters[i].getAttribute("data-filter") === projects[x].getAttribute("data-category")) {
                        filteredProjects.push(projects[x]);
                    }
                }
            }

            for (let n = 0; n < filteredProjects.length; n++) {
                filteredProjects[n].style.display = "block";
                filteredProjects[n].style.transition = "opacity 0.3s, transform 0.3s";
                filteredProjects[n].style.opacity = "0";
                filteredProjects[n].style.transform = "scale(0.8)";

                setTimeout(() => {
                    filteredProjects[n].style.opacity = "1";
                    filteredProjects[n].style.transform = "scale(1)";
                }, 20);
            }
        }, 300);
    });
}

//4
var cardWidth = document.querySelector(".testimonial-card").offsetWidth;
var cardNum = 0;
var circles = document.querySelectorAll(".carousel-indicator");
function move() {
    for (let j = 0; j < circles.length; j++) {
        circles[j].classList.remove("bg-accent", "active", "hover:scale-125", "scale-125", "bg-linear-to-r", "from-primary", "to-secondary");
        circles[j].classList.add("dark:bg-slate-600");
    }
    document.getElementById("testimonials-carousel").style.transform = `translateX(${cardWidth * cardNum}px)`;
    for (let i = 0; i < circles.length; i++) {
        circles[cardNum].classList.add("bg-accent", "active", "hover:scale-125", "scale-125", "bg-linear-to-r", "from-primary", "to-secondary");
        circles[cardNum].classList.remove("dark:bg-slate-600")
    }
}
document.querySelector("#next-testimonial").addEventListener("click", function () {
    cardNum++;
    if (cardNum == 4) {
        cardNum = 0;
    }
    move();
});

document.querySelector("#prev-testimonial").addEventListener("click", function () {
    cardNum--;
    if (cardNum < 0) {
        cardNum = 3;
    }
    move();
});

for (let i = 0; i < circles.length; i++) {
    circles[0].classList.add("bg-accent", "active", "hover:scale-125", "scale-125", "bg-linear-to-r", "from-primary", "to-secondary");
    circles[0].classList.remove("dark:bg-slate-600")

    circles[i].addEventListener("click", function () {
        cardNum = i;
        move();
    })
};

//5

//MOVE SIDEBAR
var sidebar = document.getElementById("settings-sidebar");
var toggle = document.getElementById("settings-toggle");
var closeBtn = document.getElementById("close-settings");

function openSidebar() {
    sidebar.classList.remove("translate-x-full");
    toggle.style.right = sidebar.offsetWidth + "px";
}

function closeSidebar() {
    sidebar.classList.add("translate-x-full");
    toggle.style.right = "0px";
}

toggle.addEventListener("click", function () {
    if (sidebar.classList.contains("translate-x-full")) {
        openSidebar();
    } else {
        closeSidebar();
    }
});

closeBtn.addEventListener("click", closeSidebar);


//CHANGE FONT
var fonts = document.querySelectorAll(".font-option");
var check = document.querySelectorAll(".font-option div");

var selectedFont;
var savedFont = localStorage.getItem("savedFont");

function checked(index) {
    document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");

    for (let j = 0; j < check.length; j++) {
        check[j].classList.add("opacity-0");
        fonts[j].classList.remove("border","border-primary","hover:border-primary/50","hover:bg-slate-50","dark:hover:bg-slate-800/50","active","bg-slate-50","dark:bg-slate-800");
    }
    check[index].classList.remove("opacity-0");
    fonts[index].classList.add("border","border-primary","hover:border-primary/50","hover:bg-slate-50","dark:hover:bg-slate-800/50","active","bg-slate-50","dark:bg-slate-800");

    selectedFont = fonts[index].getAttribute("data-font");
    document.body.classList.add(`font-${selectedFont}`);

    localStorage.setItem("savedFont", selectedFont);
}

if (savedFont) {
    for (let i = 0; i < fonts.length; i++) {
        if (fonts[i].getAttribute("data-font") === savedFont) {
            checked(i);
        }
    }
} else {
    checked(1);
}

for (let i = 0; i < fonts.length; i++) {
    fonts[i].addEventListener("click", function () {
        checked(i);
    });
}

//ADD COLOR BUTTONS 
var colors = [
    {
        title:"Purple Blue",
        primary:"#6366f1",
        secondary:"#8b5cf6",
        accent:"#a855f7",
    },
    {
        title:"Pink Orange",
        primary:"#ec4899",
        secondary:"#f97316",
        accent:"#fb923c",
    },
    {
        title:"Green Emerald",
        primary:"#10b981",
        secondary:"#059669",
        accent:"#34d399",
    },
    {
        title:"Blue Cyan",
        primary:"#3b82f6",
        secondary:"#06b6d4",
        accent:"#22d3ee",
    },
    {
        title:"Red Rose",
        primary:"#ef4444",
        secondary:"#f43f5e",
        accent:"#fb7185",
    },
    {
        title:"Amber Orange",
        primary:"#f59e0b",
        secondary:"#ea580c",
        accent:"#fbbf24",
    }
]
var colorCircles="";
for(let i=0 ; i<colors.length ;i++){
    colorCircles +=`<button class="color w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm" title="${colors[i].title}" data-primary="${colors[i].primary}" data-secondary="${colors[i].secondary}" style="background: linear-gradient(135deg, ${colors[i].primary}ff, ${colors[i].secondary}ff);"></button>`
}
document.getElementById("theme-colors-grid").innerHTML= `${colorCircles}`;

//CHANGE COLOR
var colorBtns = document.querySelectorAll(".color");

var selectedPrimaryColor;
var selectedSecondaryColor;
var selectedAccentColor;

var savedPrimaryColor = localStorage.getItem("savedPrimaryColor");
var savedSecondaryColor = localStorage.getItem("savedSecondaryColor");
var savedAccentColor = localStorage.getItem("savedAccentColor");

var navDefaultColor = "oklch(86.9% .022 252.894)";

function updateNavColors() {
    for (let i = 0; i < navLinks.length; i++) {
        if (navLinks[i].classList.contains("active")) {
            navLinks[i].style.color = selectedAccentColor;
        } else {
            navLinks[i].style.color = navDefaultColor;
        }
    }
}

function selected(index) {
    
    for (let j = 0; j < colorBtns.length; j++) {
        colorBtns[j].classList.remove("active","ring-2","ring-primary","ring-offset-2","ring-offset-white","dark:ring-offset-slate-900");
    }
    colorBtns[index].classList.add("active","ring-2","ring-primary","ring-offset-2","ring-offset-white","dark:ring-offset-slate-900");

    selectedPrimaryColor = colors[index].primary;
    selectedSecondaryColor = colors[index].secondary;
    selectedAccentColor = colors[index].accent;

    document.documentElement.style.setProperty("--color-primary",selectedPrimaryColor)
    document.documentElement.style.setProperty("--color-secondary",selectedSecondaryColor)
    document.documentElement.style.setProperty("--color-accent",selectedAccentColor)

    localStorage.setItem("savedPrimaryColor", selectedPrimaryColor);
    localStorage.setItem("savedSecondaryColor", selectedSecondaryColor);
    localStorage.setItem("savedAccentColor", selectedAccentColor);

    updateNavColors() 

}
if (savedPrimaryColor && savedSecondaryColor && savedAccentColor) {
    for (let i = 0; i < colorBtns.length; i++) {
        if (colors[i].primary == savedPrimaryColor && colors[i].secondary == savedSecondaryColor && colors[i].accent == savedAccentColor) {
            selected(i);
        }
    }
} else {
    selected(0);
}

for (let i = 0; i < colorBtns.length; i++) {
    colorBtns[i].addEventListener("click", function () {
        selected(i);
    });
}

//RESET BUTTON
document.getElementById("reset-settings").addEventListener("click",function(){
    selected(0);
    checked(1);
})

//6
var scrollBtn = document.getElementById("scroll-to-top");
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        scrollBtn.classList.remove("opacity-0", "invisible");
        scrollBtn.classList.add("opacity-100", "visible");
    } else {
        scrollBtn.classList.add("opacity-0", "invisible");
        scrollBtn.classList.remove("opacity-100", "visible");
    }
});

scrollBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
