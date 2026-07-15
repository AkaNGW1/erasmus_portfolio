function Skills({list}) {

    return (
        <div id="skills" className="skills">

            <h2>My Skills:</h2>

            <div className="mySkills">
                {list.map((skill, index) => (
                    <p key={index} className="skillsLink">{skill},</p>
                ))}
            </div>

            <style>{`
                
                .mySkills {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    padding: 10px;
                }

                .skills {
                    background-color: #696969;
                    padding: 10px;
                    color: white;
                }

                .skillsLink {
                    margin: 2px;
                }

            `}</style>

        </div>
    );

}

export default Skills;