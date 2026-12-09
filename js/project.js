
// ====================================
// ADRXDEV - PROJECTS SYSTEM
// ====================================

const projects = [
    {
        title: "ADRXDEV Portfolio",
        category: "Web Development",
        description: "Portfolio profesional dengan animasi moden dan reka bentuk futuristik.",
        image: "assets/images/project-1.jpg",
        link: "#"
    },
    {
        title: "JOKI BY ADRIEAN",
        category: "Business Website",
        description: "Platform tempahan servis Roblox dengan sistem pesanan.",
        image: "assets/images/project-2.jpg",
        link: "https://adriean-joki-murah.lovable.app/"
    },
    {
        title: "Digital Clock",
        category: "JavaScript",
        description: "Jam digital interaktif dengan paparan masa secara langsung.",
        image: "assets/images/project-3.jpg",
        link: "#"
    },
    {
        title: "MALAM TERAKHIR",
        category: "Game Development",
        description: "Projek permainan seram multiplayer menggunakan Roblox Studio.",
        image: "assets/images/project-4.jpg",
        link: "#"
    },
    {
        title: "Coming Soon",
        category: "Upcoming Project",
        description: "Projek baharu ADRXDEV akan datang tidak lama lagi.",
        image: "assets/images/project-5.jpg",
        link: "#"
    }
];

// ====================================
// DISPLAY PROJECTS
// ====================================

function displayProjects() {

    const projectContainer =
        document.querySelector(".projects-grid");

    if (!projectContainer) return;

    projectContainer.innerHTML = "";

    projects.forEach((project, index) => {

        const card = document.createElement("div");

        card.className = "project-card reveal";

        card.style.transitionDelay = `${index * 100}ms`;

        card.innerHTML = `
            <div class="project-image">
                <img
                    src="${project.image}"
                    alt="${project.title}"
                    loading="lazy"
                >
            </div>

            <div class="project-info">

                <span class="project-category">
                    ${project.category}
                </span>

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <a
                    href="${project.link}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="project-link"
                >
                    Explore Project
                    <span>↗</span>
                </a>

            </div>
        `;

        projectContainer.appendChild(card);

    });

}

// ====================================
// INITIALIZE
// ====================================

document.addEventListener("DOMContentLoaded", () => {
    displayProjects();
});

