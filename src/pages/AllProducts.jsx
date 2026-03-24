import axios from "axios";
import FifthContainer from "../component/Containers/FifthContainer/FifthContainer";
import FourthContainer from "../component/Containers/FourthContainer/FourthContainer";
import ListItems from "../component/ListItems/ListItems";
import { useEffect, useState } from "react";
import Overlay from "../component/Overlay/Overlay";

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [showOverlay, setShowOverlay] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const openDeleteModal = (product) => {
    setSelectedProduct(product);
    setShowOverlay(true);
  };
  ///////////////////////////////////Delete Product////////////////////////////////////
  const deleteProduct = () => {
    axios
      .delete(`https://vica.website/api/items/${selectedProduct.id}`, {
        headers: {
          Accept: "application/json",
          Authorization: localStorage.getItem("token"),
        },
      })
      .then(() => {
        setProducts(products.filter((p) => p.id !== selectedProduct.id));
        setShowOverlay(false);
      })
      .catch((err) => console.log(err));
  };
  /////////////////////////////////GET All Products//////////////////////////////////////
  useEffect(() => {
    axios
      .get("https://vica.website/api/items", {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: localStorage.getItem("token"),
        },
      })
      .then((res) => {
        console.log(res.data);
        setProducts(res.data);
      })
      .catch((err) => console.log(err));
  }, []);
  return (
    <FourthContainer>
      <FifthContainer title="Manage Products" addBtn={true} />
      <ListItems productsItems={products} openDeleteModal={openDeleteModal} />
      {showOverlay && (
        <Overlay
          closeModal={() => setShowOverlay(false)}
          question="Are you sure you want to delete the product?"
          btnFun={deleteProduct}
        />
      )}
    </FourthContainer>
  );
};

export default AllProducts;
