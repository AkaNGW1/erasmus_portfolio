import Logo from "../assets/Logo.png"

function Navbar() {
    return (
        <div className="navbar" style={
            {display: "flex", justifyContent: "center", alignItems: "center", justifyContent: "space-between",
                backgroundColor: "white",
            }}>
            <div style={{display: "flex", justifyContent: "center", alignItems: "center",}}>
                <img src={Logo} alt="Portfolio Logo" style={{width: "150px", height: "150px", margin: "5px"}}/>
                <h1 style={{margin: "20px", color: "black"}}>My Portfolio</h1>
            </div>
            
            <div>
                <a href="#navbar">Home</a>
                <a href="#hero">About</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Projects</a>
                <a href="#con">Contact</a>
            </div>

            <style>{`
                a {
                margin: 0px 1em 0px 0px;
                font-size: 25px;
                color: black;
                transition: color 0.2s;
                text-decoration: none;
                }
                a:hover {
                color: blue;
                }
            `}</style>
            
        </div>
    )
}

export default Navbar;