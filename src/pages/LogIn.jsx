import { useEffect, useState } from "react";
import { inputelementsForLogIn } from "../assets/js/info";
import PrimaryContainer from "../component/Containers/PrimaryContainer/PrimaryContainer";
import PrimaryForm from "../component/forms/PrimaryForm/PrimaryForm";
import { useNavigate } from "react-router-dom";
const LogIn = () => {
  const logInFooter = {
    content: "Don’t have an accoun?",
    url: "/register",
    linkContent: "Sign up",
  };

  const [data, setData] = useState({});
  const navigate = useNavigate();
  //////////////////////////////Log In //////////////////////////////
  useEffect(() => {
    if (data.email) {
      console.log(data);
      fetch("https://vica.website/api/task-login", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })
        .then((res) => res.json())
        .then((res) => {
          console.log(res);
          if (res.token) {
            localStorage.setItem("token", `Bearer ${res.token}`);
            localStorage.setItem("user name", ` ${res.user.user_name}`);
            localStorage.setItem("first name", ` ${res.user.first_name}`);
            localStorage.setItem("last name", ` ${res.user.last_name}`);
            localStorage.setItem(
              "img profile",
              ` ${res.user.profile_image_url}`,
            );
            navigate("/dashboard");
          } else {
            alert("Incorrect login");
          }
        })
        .catch((err) => console.log(err));
    }
  }, [data]);
  return (
    <PrimaryContainer>
      <PrimaryForm
        title="Sign In"
        supTitli="Please enter your email and password to continue"
        inputElements={inputelementsForLogIn}
        submitVal="Sign In"
        formfooter={logInFooter}
        setData={setData}
      />
    </PrimaryContainer>
  );
};

export default LogIn;
