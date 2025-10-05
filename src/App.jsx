import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Calculator from "./components/Calculator";
import TodoApp from "./components/TodoApp";

function App() {
  return (
    <BrowserRouter>
      {/* Navbar DaisyUI */}
      <div className="navbar bg-base-100 shadow-md px-4">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost normal-case text-xl text-primary">
            MyApp 🚀
          </Link>
        </div>
        <div className="flex-none">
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
    </BrowserRouter>
  );
}

export default App;
