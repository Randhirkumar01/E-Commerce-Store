import Routing from "./Utils/Routing";
import { Link, useLocation } from "react-router-dom";

function App() {

  const {search,pathname} = useLocation()

  return (
    <div className="h-screen w-full bg-slate-100 flex">
      <Link
        to="/"
        className={`absolute top-3 left-[23vmax] border h-[3vmax] hover:text-red-500 px-4 py-1 bg-zinc-100 
        rounded transition-all duration-300 text-slate-700 font-semibold ${
          pathname === "/" && search === ""
            ? "hidden"
            : "block"
        }`}
      >
        Home
      </Link>
      <Routing />
    </div>
  );
}

export default App;
