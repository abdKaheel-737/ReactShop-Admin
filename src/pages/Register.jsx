import { useEffect, useState } from "react";
import { inputelementsForRegister } from "../assets/js/info";
import PrimaryContainer from "../component/Containers/PrimaryContainer/PrimaryContainer";
import PrimaryForm from "../component/forms/PrimaryForm/PrimaryForm";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const RegisterFooter = {
    content: "Already have an account?",
    url: "/",
    linkContent: "Sign In",
  };
  const navigate = useNavigate();
  const [data, setData] = useState({});
  ///////////////////////////////Regiister///////////////////////
  useEffect(() => {
    if (data.email) {
      console.log(data);
      const formData = new FormData();
      formData.append("first_name", data.first_name);
      formData.append("last_name", data.last_name);
      formData.append("user_name", data.first_name + "   " + data.last_name);
      formData.append("email", data.email);
      formData.append("password", data.password);
      formData.append("password_confirmation", data.password_confirmation);
      formData.append("profile_image", data.profile_image);
      fetch("https://vica.website/api/register", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      })
        .then((res) => res.json())
        .then((res) => {
          console.log(res);
          localStorage.setItem("token", `Bearer ${res.data.token}`);
          localStorage.setItem("user name", ` ${res.data.user.user_name}`);
          localStorage.setItem("first name", ` ${res.data.user.first_name}`);
          localStorage.setItem("last name", ` ${res.data.user.last_name}`);
          localStorage.setItem(
            "img profile",
            ` ${res.data.user.profile_image_url}`,
          );
          navigate("/dashboard");
        })
        .catch((err) => console.log(err));
    }
  }, [data]);
  return (
    <PrimaryContainer>
      <PrimaryForm
        title="Sign Up"
        supTitli="Create a account to continue"
        inputElements={inputelementsForRegister}
        submitVal="Sign UP"
        formfooter={RegisterFooter}
        setData={setData}
      />
    </PrimaryContainer>
  );
};

export default Register;
