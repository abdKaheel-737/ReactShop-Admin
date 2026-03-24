import { Outlet, useNavigate } from "react-router-dom";
import SecondContainer from "../component/Containers/SecondContainer/SecondContainer";
import SideBar from "../component/SideBar/SideBar";
import TopBar from "../component/TopBar/TopBar";
import ThirdContainer from "../component/Containers/ThirdContainer/ThirdContainer";
import { useEffect, useState } from "react";
import Overlay from "../component/Overlay/Overlay";

const Dashboard = () => {
  const [showOverlay, setshowOverlayl] = useState(false);
  const navigate = useNavigate();
  //////////////////////////Chiked Login Is Done Or Not///////////////////
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/");
    }
  }, []);
  /////////////////////////////////Log Out/////////////////////////////
  const logOut = () => {
    fetch("https://vica.website/api/logout", {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((res) => {
        console.log(res);
        localStorage.removeItem("token");
        localStorage.removeItem("img profile");
        localStorage.removeItem("last name");
        localStorage.removeItem("user name");
        localStorage.removeItem("first name");

        navigate("/");
      })
      .catch((err) => console.log(err));
  };
  return (
    <div>
      <SecondContainer>
        <SideBar openOverlaytModal={() => setshowOverlayl(true)} />
        <ThirdContainer>
          {window.location.pathname == "/dashboard" ? (
            <TopBar pageDescription="Products" />
          ) : window.location.pathname == "/dashboard/add" ? (
            <TopBar pageDescription="Products / Add " />
          ) : (
            <TopBar pageDescription="Products / Edit" />
          )}
          <Outlet />
        </ThirdContainer>
      </SecondContainer>
      {showOverlay && (
        <Overlay
          closeModal={() => setshowOverlayl(false)}
          question="Are you sure you want to Logout?"
          btnFun={logOut}
        />
      )}
    </div>
  );
};

export default Dashboard;
