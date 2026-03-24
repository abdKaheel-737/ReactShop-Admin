import { useEffect, useState } from "react";
import { inputelementsToAddProduct } from "../assets/js/info";
import FifthContainer from "../component/Containers/FifthContainer/FifthContainer";
import FourthContainer from "../component/Containers/FourthContainer/FourthContainer";
import SecondForm from "../component/forms/SecondForm/SecondForm";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const AddPruducts = () => {
  const [data, setData] = useState({});
  const navigate = useNavigate();
  useEffect(() => {
    if (data.name) {
      console.log(data);
      axios
        .post("https://vica.website/api/items", data, {
          headers: {
            "Content-Type": "multipart/form-data",
            Accept: " application/json",
            Authorization: localStorage.getItem("token"),
          },
        })
        .then((res) => {
          console.log(res.data);
          navigate("/dashboard");
        })
        .catch((err) => console.log(err.data));
    }
  }, [data]);
  return (
    <FourthContainer>
      <FifthContainer title="Add Product" />
      <SecondForm
        inputElement={inputelementsToAddProduct}
        btnVal="Save"
        setData={setData}
      />
    </FourthContainer>
  );
};
