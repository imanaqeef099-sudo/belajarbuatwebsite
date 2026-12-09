
const projects = [
    {
        title: "ADRXDEV Website",
        category: "Web Development",
        description: "Website portfolio peribadi dengan animasi moden.",
        image: "assets/images/project-1.jpg",
        link: "#"
    },
    {
        title: "JOKI BY ADRIEAN",
        category: "Business Website",
        description: "Website tempahan servis Roblox.",
        image: "assets/images/project-2.jpg",
        link: "https://adriean-joki-murah.lovable.app/"
    },
    {
        title: "Digital Clock",
        category: "JavaScript",
        description: "Jam digital dengan paparan masa secara langsung.",
        image: "assets/images/project-3.jpg",
        link: "#"
    },
    {
        title: "MALAM TERAKHIR",
        category: "Game Development",
        description: "Projek permainan seram multiplayer Roblox.",
        image: "assets/images/project-4.jpg",
        link: "#"
    }
];

const projectContainer = document.querySelector(".projects-grid");

if (projectContainer) {
    projectContainer.innerHTML = "";

    projects.forEach((project, index) => {
        const card = document.createElement("div");

        card.className = "project-card";

        card.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
            </div>

            <div class="project-info">
                <span>${project.category}</span>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <a href="${project.link}" target="_blank">
                    Lihat Projek →
                </a>
            </div>
        `;

        projectContainer.appendChild(card);
    });
}
