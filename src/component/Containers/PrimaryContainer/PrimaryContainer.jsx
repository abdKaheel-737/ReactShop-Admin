import { ovalsCopy } from "../../../assets/js/info";
import "./PrimaryContainer.css";

const Container = ({ children }) => {
  return (
    <div className="primary-container">
      {ovalsCopy?.map((ovl, index) => {
        return (
          <svg
            key={index}
            xmlns="http://www.w3.org/2000/svg"
            width={ovl?.width}
            height={ovl?.height}
            viewBox={ovl?.viewBox}
            fill="none"
            className={ovl?.class}
          >
            <path
              opacity={ovl?.opacity}
              fillRule="evenodd"
              clipRule="evenodd"
              d={ovl?.path}
              fill="#568AFF"
            />
          </svg>
        );
      })}
      {children}
    </div>
  );
};

export default Container;
