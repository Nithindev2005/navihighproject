import "./Home.css";
import logo from "./assets/logo.png";

function Home() {
    return (
        <div className="home">

            <nav className="navbar">

                <div className="logo">
                    <img src={logo} alt="NaviHigh Logo" />
                    <h2>NaviHigh</h2>
                </div>

                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Services</li>
                    <li>Courses</li>
                    <li>Contact</li>
                </ul>

                <button className="login-btn">
                    Login
                </button>

            </nav>


            <section className="hero">

                <div className="hero-left">

                    <h1>
                        Empower your <span>Future</span> with AI &
                        <br />
                        Technology
                    </h1>

                    <p>
                        NaviHigh provides modern learning experiences,
                        innovative AI solutions, and technology-driven
                        education for students and professionals.
                    </p>


                    <div className="buttons">

                        <button className="primary-btn">
                            Get Started
                        </button>

                        <button className="secondary-btn">
                            Learn More
                        </button>

                    </div>

                </div>


                <div className="hero-right">
                    <img src={logo} alt="logo" />
                </div>


            </section>


            <section className="features">

                <div className="card">
                    <h3>AI Learning</h3>
                    <p>
                        Interactive AI-powered learning experience.
                    </p>
                </div>


                <div className="card">
                    <h3>Career Growth</h3>
                    <p>
                        Build skills for tomorrow's technology careers.
                    </p>
                </div>


                <div className="card">
                    <h3>Innovation</h3>
                    <p>
                        Create future-ready projects using modern tools.
                    </p>
                </div>


            </section>

        </div>
    );
}

export default Home;