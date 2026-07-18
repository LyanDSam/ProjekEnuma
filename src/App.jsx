
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./page/Home";
import NotFound from "./page/NotFound";
import About from "./page/About";
import Project from "./page/Project";
import TodoApp from "./page/TodoApp";
import Jurnal from "./page/Jurnal";

function App() {


  return (
    <div className=" min-h-screen">
      <Navbar />
      <Routes >
        <Route path="/" element={<Home />}/>
        <Route path="/about" element={<About />}/>
        <Route path="/protofolio" element={<Project />}/>
        <Route path="/todo" element={<TodoApp />}/>
        <Route path="/jurnal" element={<Jurnal />}/>
        <Route path="*" element={<NotFound />}/>
      </Routes>
    </div>
  );
}

export default App;
