const projects = [
    {
        title: "Portfolio Website",
        description: "Full Stack Personal Portfolio Website",
        tech: "HTML, CSS, JavaScript"
    },
    {
        title: "Placement Prediction System",
        description: "ML based placement prediction project",
        tech: "Python, Flask, Machine Learning"
    }
];

const projectList = document.getElementById("project-list");

projects.forEach(project => {

    const projectCard = document.createElement("div");

    projectCard.classList.add("project-card");

    projectCard.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <p><strong>Tech:</strong> ${project.tech}</p>
    `;

    projectList.appendChild(projectCard);

});
