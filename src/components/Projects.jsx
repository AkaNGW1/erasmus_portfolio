function Projects({projects}) {

    return (
        <div id="projects">

            <h2>Projects</h2>

                <div className="projects">
                    {projects.map((project, index) => (
                        <div className="movies" key={index}>
                            <p id="title">{project.title}</p>
                            <p>{project.description}</p>
                            <img src={project.image} alt={project.title} />
                            <button type="button">Open Website</button>
                        </div>
                    ))}
                </div>
            

            <style>{`

                #projects {
                    background-color: black;
                    padding: 5px;
                }
                
                .projects {
                    display: flex;
                    justify-content: space-around;
                    flex-wrap: wrap;
                    background-color: black;
                    padding: 5px;
                }

                .projects img {
                    width: 100%;
                    border: 3px solid gray;
                    border-radius: 20px;
                }

                .movies {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    width: 30%;
                    padding: 5px;
                    color: white;
                }

                .movies #title {
                    font-size: 120%;
                }

            `}</style>

        </div>
    );

}

export default Projects;