import "./Nav.scss"
import logoImg from "../images/logoImg.png";
const Nav = () => {
  return (
    <div className="nav">
        <div className="container">
            <div className="nav_box">
                <a href="#!" className="nav_logo"><img src={logoImg} width={55} alt="" />Aliev Xayrulla</a>
                <ul className="nav_list">
                    <li><a href="#!" className="nav_list_link">Home</a></li>
                    <li><a href="#!" className="nav_list_link">Collection</a></li>
                    <li><a href="#!" className="nav_list_link">Category</a></li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Nav