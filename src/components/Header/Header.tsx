import { Link } from "react-router-dom";
import css from "./Header.module.css";

const Header = () => {
  return (
    <div>
      <ul className={css.list}>
        <li className={css.listItem}>
          <Link className={css.linkHome} to="/">
            {" "}
            Rental<span className={css.marker}>Car</span>
          </Link>
        </li>
        <li className={css.listItem}>
          <Link className={css.link} to="/">
            Home
          </Link>
          <Link className={css.link} to="/catalog">
            Catalog
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Header;
