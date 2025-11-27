import { CartIcon, LogInIcon, SearchIcon } from "../../assets/icons/Icons";
import { useLoginState } from "../../store";

export default function Navbar() {
    const { isLoggedIn, setIsLoggedIn } = useLoginState();
    return (
        <div className="nav-bar-wrapper">
            <div className="logo-container">GS</div>
            <div className="nav-bar-container">
                <a href="#Home">Home</a>
                <a href="#Shop">Shop</a>
                <a href="#Plant Care">Plant Care</a>
                <a href="#Blogs">Blogs</a>
            </div>
            <div className="right-side-container">
                <div>
                    <SearchIcon />
                </div>
                <div>
                    <CartIcon />
                </div>
                <div onClick={() => setIsLoggedIn(!isLoggedIn)}>
                    <LogInIcon />
                    Login
                </div>
            </div>
        </div>
    );
}
