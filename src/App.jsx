import { HashRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Calculator from "./components/Calculator";
import TodoApp from "./components/TodoApp";

function App() {
  return (
    <HashRouter>
      {/* Navbar DaisyUI Responsive */}
      <div className="navbar bg-base-100 shadow-md px-4">
        <div className="flex-1">
          <Link to="#" className="btn btn-ghost normal-case text-xl text-primary">
            MiniProject 1 & 2 ReactJS
          </Link>
        </div>

      <div className="flex-none">
        <details className="dropdown dropdown-end">
          <summary className="btn btn-ghost">
            🌗
          </summary>
          <ul className="menu dropdown-content bg-base-100 rounded-box w-40 shadow">
            <li><button onClick={() => document.documentElement.setAttribute('data-theme', 'dark')}>Dark</button></li>
            <li><button onClick={() => document.documentElement.setAttribute('data-theme', 'light')}>Light</button></li>
            <li><button onClick={() => document.documentElement.setAttribute('data-theme', 'cyberpunk')}>Cyberpunk</button></li>
            <li><button onClick={() => document.documentElement.setAttribute('data-theme', 'cupcake')}>Cupcake</button></li>
          </ul>
        </details>
      </div>

        {/* Tombol toggle menu untuk HP */}
        <div className="flex-none lg:hidden">
          <details className="dropdown dropdown-end">
            <summary className="btn btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </summary>
            <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-40 p-2 shadow">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/todo">Todo App</Link></li>
              <li><Link to="/calculator">Calculator</Link></li>
            </ul>
          </details>
        </div>

        {/* Menu besar untuk layar lebar */}
        <div className="hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/todo">Todo App</Link></li>
            <li><Link to="/calculator">Calculator</Link></li>
          </ul>
        </div>
      </div>

      {/* Routing */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/todo" element={<TodoApp />} />
        <Route path="/calculator" element={<Calculator />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
