import { HiPlus } from "react-icons/hi";
import "./FifthContainer.css";
import { NavLink } from "react-router-dom";

const FifthContainer = ({ title, addBtn }) => {
  return (
    <div className="fifth-container">
      <h1>{title}</h1>
      {addBtn && (
        <NavLink to="add">
          <HiPlus />
          Add Product
        </NavLink>
      )}
    </div>
  );
};

export default FifthContainer;
