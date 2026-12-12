import logo from "../assets/logo.png"

function Header() {
    return (
        <div className="headerBox">
            <div className="headerTop">
                <div className="logo">
                    <img src={logo} alt="CodeTracker logo" />
                </div>

                <div className="name">
                    <h2>CodeTracker</h2>
                </div>
            </div>

            <div className="headerBottom">
                <h1>Track your progress</h1>
                <p>One problem closer to becoming a better developer.</p>
            </div>
        </div>

    )
}

export default Header