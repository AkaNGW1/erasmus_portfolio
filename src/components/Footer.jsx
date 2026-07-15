function Footer() {

    return (
        <div className="footer">

            <button type="button" onClick={themeSwap} id="button">Swap theme</button>

            <a href="#" id="back">↑ Back to Top ↑</a>

            <div id="links">
                <a href="#"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtlpO0UzJ-cKpmNRJQXjUQECWfNBtcoiRC6nDtHaMEhQ&s" alt="Github" /></a>
                <a href="#"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXoMFtNYy-gfuvVnQkKSiDAmfYt0ynmaGz55WPNbUPZw&s" alt="Facebook" /></a>
                <a href="#"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBBpn4snpTRIUzg_X9WKLKLDQ3YvIX24KWH7fQE2v2JA&s=10" alt="Linkedin" /></a>
            </div>

            <p>&copy;My Portfolio | All Rights Reserved</p>

            <style>{`

                .footer img {
                    height: 50px;
                    border-radius: 100%;
                }

                .footer {
                    padding: 10px;
                }

                .footer #button {
                    width: 100px;
                    height: 50px;
                }

                #links {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 5px;
                }

                .footer #back {
                    color: white;
                    margin: 20px;
                }

                .footer #back:hover {
                    background-color: #555;
                    transform: translateY(-3px);
                }

            `}</style>

        </div>
    );

}

export default Footer;