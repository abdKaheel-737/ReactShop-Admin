import { LiaCloudUploadAltSolid } from "react-icons/lia";
import "./SecondForm.css";
import { useState } from "react";

const SecondForm = ({
  inputElement,
  btnVal,
  setData,
  oldImageProduct,
  submitForm,
}) => {
  const [preview, setPreview] = useState(null);
  const [formData, setFormData] = useState({});
  const hundleDataForm = (e) => {
    e.preventDefault();
    setData(formData);
    setFormData({});
    setPreview(null);
    submitForm(true);
  };

  return (
    <form className="form2" onSubmit={hundleDataForm}>
      <div className="left-container">
        {inputElement?.map((input, index) => {
          return (
            <div className="input-container" key={index}>
              <label htmlFor={index}>{input?.lableContent}</label>
              <input
                required
                type={input?.type}
                placeholder={input?.placeholder}
                defaultValue={input.oldData}
                id={index}
                onChange={(event) =>
                  setFormData({
                    ...formData,
                    [input.name]: event.target.value,
                  })
                }
              />
            </div>
          );
        })}
        <input type="submit" value={btnVal} />
      </div>
      <div className="reght-container">
        <label htmlFor="profileImage" className="upload-box">
          <svg className="border-svg">
            <rect x="1.5" y="0.5" rx="2" ry="2" />
          </svg>
          {preview || oldImageProduct ? (
            <img src={preview || oldImageProduct} className="preview-image" />
          ) : (
            <span className="upload-icon">
              <LiaCloudUploadAltSolid />
            </span>
          )}
        </label>

        <input
          type="file"
          id="profileImage"
          onChange={(event) => {
            const file = event.target.files[0];

            if (file) {
              setPreview(URL.createObjectURL(file));
            }
            setFormData({
              ...formData,
              image: file,
            });
          }}
        />
      </div>
    </form>
  );
};

export default SecondForm;
