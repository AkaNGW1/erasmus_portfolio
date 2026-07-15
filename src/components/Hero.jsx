import Image from "../assets/Image.jpg"

function Hero() {
    return (
        <div id="hero" className="hero">

            <img src={Image} alt="Profile Image" />
            <h2>Wojtek Garbarz</h2>
            <p className="Prof">React Student</p>
            <p className="Desc">I like coding and developing websites in React JS!</p>

            <style>{`

                .hero {
                    background-color: #696969;
                    padding: 10px;
                }

                .hero img {
                    width: 125px;
                    height: 125px;
                    border-radius: 100%;
                }

                h2 {
                    font-size: 220%;
                }

                .Prof {
                    color: white;
                    font-size: 120%;
                    margin-bottom: 5px;
                }

                .Desc {
                    color: white;
                }


            `}</style>
            
        </div>
    )
}

export default Hero;