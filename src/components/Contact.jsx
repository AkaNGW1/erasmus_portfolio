import { useState } from "react";

function Contact() {

    const [name, setName] = useState(""); 
    const [email, setEmail] = useState(""); 
    const [message, setMessage] = useState(""); 

    const [show, setShow] = useState(true);

    return (
        <div id="con" className="contact">

                <div id="title">
                    <h2>Contact Me </h2>
                    <button type="button" onClick={ (e) => setShow(!show)}>{show ? "Hide" : "Show"}</button>
                </div>
                
                { show 
                && <div id="contact">
                    <input type="text" name="name" id="name" placeholder="Your name..." onChange={ (e) => setName(e.target.value)}/>
                    <input type="email" name="email" id="email" placeholder="Your email..." onChange={ (e) => setEmail(e.target.value)}/>
                    <input type="text" name="message" id="message" placeholder="Your message..." onChange={ (e) => setMessage(e.target.value)}/>
                </div>}
                    
                { name && <p>Hello {name}. { email && "(email: "+email+")"}</p>}
                        
                { message && <p>{message}</p>}
                

            <style>{`
                
                .contact {
                    background-color: #696969;
                    padding: 5px;
                }

                #title {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 5px;
                }

                #title button {
                    height: 40px;
                    background-color: white;
                    color: black;
                    margin: 10px;
                }

                #contact {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                }

                #message {
                    height: 65px;
                    width: 225px;
                }

            `}</style>

        </div>
    );

}

export default Contact;