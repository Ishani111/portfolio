import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { ThemeProvider, useTheme } from "./ThemeContext";
import Signin from "./login";
import Stopwatch from "./stopwatch";
import Counter from "./counter";
import ThemeToggle from "./ThemeToggle";
import Registration from "./Registration";
import Factorial from "./Factorial";
import Home from "./home";
import Todo from "./todo";
import Student from "./student";
import Weather from "./weather";
import MapFree from "./map";
import "./App.css";
import Calculator from "./calculator";
import Intro from "./intropage";
import Footer from "./footer";
import SnakeGame from "./Snakegame";

const sections = ["about", "skills", "projects", "experience", "education", "contact"];

// Scrolls to the section named in the URL hash, or to the top on a new page.
function ScrollToHash() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return null;
}

function Layout() {
  const { theme, themeName, setThemeName } = useTheme();

  return (
    <div className="page-wrapper" style={{ background: theme.bg, minHeight: "100vh", transition: "background 0.3s" }}>
      <nav className="navbar" style={{ background: theme.navBg, borderBottomColor: theme.accent }}>
        <div className="nav-brand">
          <Link className="nav-logo" to="/" style={{ background: theme.accent, color: theme.headerText }}>
            Ishani
          </Link>
        </div>
        <div className="nav-links">
          {sections.map((id) => (
            <Link key={id} className="nav-link" to={`/#${id}`} style={{ color: "#bbbbbb" }}>
              {id}
            </Link>
          ))}
        </div>
        <button
          type="button"
          className="theme-btn"
          onClick={() => setThemeName(themeName === "light" ? "dark" : "light")}
          aria-label="Switch between light and dark theme"
        >
          ◐
        </button>
      </nav>

      <ScrollToHash />
      <main style={{ flex: 1 }}>
      <Routes>
        <Route path="/playground" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Signin />} />
        <Route path="/stopwatch" element={<Stopwatch />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/ThemeToggle" element={<ThemeToggle />} />
        <Route path="/Registration" element={<Registration />} />
        <Route path="/Factorial" element={<Factorial />} />
        <Route path="/Todo" element={<Todo />} />
        <Route path="/Student" element={<Student />} />
        <Route path="/Weather" element={<Weather />} />
        <Route path="/Map" element={<MapFree />} />
        <Route path="/Calculator" element={<Calculator />} />
        <Route path="/SnakeGame" element={<SnakeGame />} />
        <Route path="/" element={<Intro/>} />
      </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <Layout />
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;