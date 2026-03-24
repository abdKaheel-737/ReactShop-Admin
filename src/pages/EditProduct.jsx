import { useEffect, useState } from "react";

import FifthContainer from "../component/Containers/FifthContainer/FifthContainer";
import FourthContainer from "../component/Containers/FourthContainer/FourthContainer";
import SecondForm from "../component/forms/SecondForm/SecondForm";
import { useNavigate, useParams } from "react-router-dom";

// import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export const EditProduct = () => {
  const [data, setData] = useState({});
  const [oldData, setOldData] = useState({});
  const [submitForm, setSubmitForm] = useState(false);
  const navigate = useNavigate();
  const params = useParams();
  ///////////////////////////////Get Old Product/////////////////////////////////////
  useEffect(() => {
    axios
      .get(`https://vica.website/api/items/${params.id}`, {
        headers: {
          Accept: "application/json",
          Authorization: localStorage.getItem("token"),
        },
      })
      .then((res) => {
        console.log(res.data);
        setOldData(res.data);
      })
      .catch((err) => console.log(err));
  }, []);
  /////////////////////////////Edit Old Product ////////////////////////////////////

  useEffect(() => {
    const newData = {
      name: data.name ? data.name : oldData.name,
      price: data.price ? data.price : oldData.price,
      image: data.image,
      _method: "PUT",
    };
    console.log(data);
    if (submitForm) {
      axios
        .post(`https://vica.website/api/items/${params.id}`, newData, {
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
  const inputelementsToEditProduct = [
    {
      type: "text",
      placeholder: "Product Name",
      name: "name",
      lableContent: "Product Name",
      oldData: oldData.name,
    },
    {
      type: "number",
      lableContent: "Price",
      name: "price",
      placeholder: "Price",
      oldData: oldData.price,
    },
  ];
  return (
    <FourthContainer>
      <FifthContainer title="Edit Product" />
      <SecondForm
        inputElement={inputelementsToEditProduct}
        btnVal="Save"
        setData={setData}
        oldImageProduct={oldData.image_url}
        submitForm={setSubmitForm}
      />
    </FourthContainer>
  );
};
export default EditProduct;
