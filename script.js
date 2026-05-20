async function loadProjects(){

    try{

        const response = await fetch("http://localhost:5000/projects");

        const projects = await response.json();

        const projectList = document.getElementById("project-list");

        projectList.innerHTML = "";

        projects.forEach(project => {

            const div = document.createElement("div");

            div.classList.add("project-card");

            div.innerHTML = `

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <strong>Technologies:</strong> ${project.tech}

            `;

            projectList.appendChild(div);

        });

    }

    catch(error){

        console.log("Error Fetching Projects:", error);

    }

}

loadProjects();