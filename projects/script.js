$(document).ready(function () {

    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    $(window).on('scroll load', function () {
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        if (window.scrollY > 60) {
            document.querySelector('#scroll-top').classList.add('active');
        } else {
            document.querySelector('#scroll-top').classList.remove('active');
        }
    });
});

document.addEventListener('visibilitychange',
    function () {
        if (document.visibilityState === "visible") {
            document.title = "Projects | Portfolio Jigar Sable";
            $("#favicon").attr("href", "/assets/images/favicon.png");
        }
        else {
            document.title = "Come Back To Portfolio";
            $("#favicon").attr("href", "/assets/images/favhand.png");
        }
    });


// fetch projects start
function getProjects() {
    // Add cache-busting parameter to prevent caching issues
    const timestamp = new Date().getTime();
    return fetch(`projects.json?t=${timestamp}`)
        .then(response => response.json())
        .then(data => {
            return data
        });
}


function showProjects(projects) {
    let projectsContainer = document.querySelector(".work .box-container");
    let projectsHTML = "";
    
    projects.forEach(project => {
        // Extract categories from the project's category string
        const categories = project.category.split(',').map(cat => cat.trim().toLowerCase());
        const categoryClass = categories.map(cat => {
            if (cat.includes('mern')) return 'mern';
            if (cat.includes('ml') || cat.includes('machine-learning') || cat.includes('deep-learning')) return 'ml';
            if (cat.includes('web') || cat.includes('frontend') || cat.includes('backend')) return 'web';
            if (cat.includes('security') || cat.includes('cryptography')) return 'security';
            return cat.replace(/\s+/g, '-');
        }).join(' ');
        
        projectsHTML += `
        <div class="grid-item ${categoryClass}">
            <div class="box">
                <img draggable="false" src="/assets/images/projects/${project.image}.png" alt="${project.name}" />
                <div class="content">
                    <div class="tag">
                        <h3>${project.name}</h3>
                    </div>
                    <div class="desc">
                        <p>${project.desc}</p>
                        <div class="btns">
                            <a href="${project.links.code}" class="btn code-btn" target="_blank"><i class="fas fa-code"></i> Code</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
    });
    
    projectsContainer.innerHTML = projectsHTML;

    // Initialize Isotope for filtering
    var $grid = $('.box-container').isotope({
        itemSelector: '.grid-item',
        layoutMode: 'fitRows',
        stagger: 30,
        transitionDuration: '0.8s'
    });

    // Filter items on button click
    $('.button-group').on('click', 'button', function () {
        $('.button-group').find('.is-checked').removeClass('is-checked');
        $(this).addClass('is-checked');
        var filterValue = $(this).attr('data-filter');
        $grid.isotope({ filter: filterValue });
    });

    // Add smooth scroll reveal animation
    const srtop = ScrollReveal({
        origin: 'bottom',
        distance: '80px',
        duration: 1000,
        reset: false
    });

    srtop.reveal('.work .box', { interval: 200 });
}

getProjects().then(data => {
    showProjects(data);
})
// fetch projects end


// disable developer mode
document.onkeydown = function (e) {
    if (e.keyCode == 123) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) {
        return false;
    }
}

// Tilt effect
VanillaTilt.init(document.querySelectorAll(".tilt"), {
  max: 15,
  speed: 400,
  glare: true,
  "max-glare": 0.3,
});

// Isotope Filter
$(document).ready(function () {
  var $grid = $(".box-container").isotope({
    itemSelector: ".box",
    layoutMode: "fitRows",
  });

  $(".button-group .btn").click(function () {
    $(".button-group .btn").removeClass("is-checked");
    $(this).addClass("is-checked");
    var filterValue = $(this).attr("data-filter");
    $grid.isotope({ filter: filterValue });
  });
});

// Scroll Reveal Animation
function revealOnScroll() {
  const boxes = document.querySelectorAll(".box");
  boxes.forEach((box) => {
    const rect = box.getBoundingClientRect();
    if (rect.top <= window.innerHeight - 100) {
      box.classList.add("revealed");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
