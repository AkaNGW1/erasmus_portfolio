function About(props) {
    return (
        <div className="about">

            <h2>About me</h2>

            <p>{props.name}</p>
            <p>Age: {props.age}</p>
            <p>City: {props.city}</p>
            <p>University: {props.uni}</p>

            <style>{`
                
                .about {
                    background-color: #708090;
                    color: white;
                    padding: 10px;
                }

            `}</style>
            
        </div>
    )
}

export default About;