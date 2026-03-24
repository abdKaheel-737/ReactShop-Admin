import { HiOutlinePencilSquare } from "react-icons/hi2";
import { RiDeleteBinLine } from "react-icons/ri";
import "./ListItems.css";
import { Link } from "react-router-dom";

const ListItems = ({ productsItems, openDeleteModal }) => {
  return (
    <div className="table-container">
      <table className="items-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Image</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {productsItems?.map((product) => (
            <tr key={product?.id}>
              <td>{product?.id}</td>

              <td className="product?-name">{product?.name}</td>

              <td className="price">${product?.price}</td>

              <td>
                <img
                  src={product?.image_url}
                  alt={product?.name}
                  className="product-img"
                />
              </td>

              <td>
                <div className="actions">
                  <Link
                    className="edit-btn"
                    to={`/dashboard/edit/${product.id}`}
                  >
                    <HiOutlinePencilSquare className="icone" />
                  </Link>
                  <button
                    className="delete-btn"
                    onClick={() => openDeleteModal(product)}
                  >
                    <RiDeleteBinLine />
                  </button>
                  <span></span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListItems;
