import Categories from "./components/Categories";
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
    <div className="content-container">
      <Navbar />
      {isLoggedIn && <Page />}
      {/* <Sidebar />
      {<PersonalInfo />} */}
      <Home />
      <Categories />
      <LoadMoreConainer />
    </div>
  );
}

export default App;
