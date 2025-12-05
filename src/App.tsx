import Categories from "./components/Categories";
import Footer from "./components/Footer";
import Navbar from "./components/layout/Navbar";
import LoadMoreConainer from "./components/LoadMoreConainer";
// import PersonalInfo from "./components/layout/PersonalInfo";
// import Sidebar from "./components/layout/Sidebar";
import Home from "./pages/Home";
import Page from "./pages/Page";
import { useLoginState } from "./store";
import "./styles/main.scss";

function App() {
    const { isLoggedIn } = useLoginState();
    return (
        <div>
            <div
                className="content-container"
                style={{ backgroundColor: isLoggedIn ? "grey" : "white" }}
            >
                <Navbar />
                {/* <Sidebar />
      {<PersonalInfo />} */}
                {isLoggedIn && <Page />}
                <Home />
                <Categories />
                <LoadMoreConainer />
                <Footer />
            </div>
        </div>
    );
}

export default App;
