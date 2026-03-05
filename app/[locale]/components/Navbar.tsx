import { Link } from "@/app/i18n/navigation";
import Language from "./Language";

const Navbar = () => {
  return (
    <header style={{ margin: "25px 0" }}>
      <div className="container">
        <div className="wrapper">
          <Link href={"/"}>
            <div>GABI</div>
          </Link>
          <Language />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
