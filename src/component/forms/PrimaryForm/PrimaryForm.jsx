import { Link } from "react-router-dom";
import "./PrimaryForm.css";
import { LiaCloudUploadAltSolid } from "react-icons/lia";
import { useState } from "react";

const Form = ({
  title,
  supTitli,
  inputElements,
  submitVal,
  formfooter,
  setData,
}) => {
  const [preview, setPreview] = useState(null);
  const [formData, setFormData] = useState({});
  const hundleDataForm = (e) => {
    e.preventDefault();
    setData(formData);
    setFormData({});
    setPreview(null);
  };
  return (
    <form className="form1" onSubmit={hundleDataForm}>
      <div className="form-header ">
        {title && <h1>{title}</h1>}
        {supTitli && <p>{supTitli}</p>}

        <div className="form-body">
          {inputElements?.map((input, index) => {
            return input.type == "file" ? (
              <div className="image-upload" key={index}>
                <label className="upload-label" htmlFor="profileImage">
                  {input.lableContent}
                </label>
                <label htmlFor="profileImage" className="upload-box">
                  <svg className="border-svg">
                    <rect x="1" y="1" width="98" height="98" rx="2" ry="2" />
                  </svg>
                  {preview ? (
                    <img src={preview} className="preview-image" />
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
                      [input.name]: file,
                    });
                  }}
                />
              </div>
            ) : (
              <div
                className="inputContainer"
                key={index}
                style={{ width: input?.width || "100%" }}
              >
                <label htmlFor={index}>{input?.lableContent}</label>
                <input
                  required
                  type={input?.type}
                  placeholder={input?.placeholder}
                  value={formData[input.name] || ""}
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
        </div>
      </div>
      <div className="form-footer">
        <input type="submit" value={submitVal} />
        {formfooter && (
          <p>
            <span>{formfooter?.content}</span>
            <Link to={formfooter?.url}>{formfooter?.linkContent}</Link>
          </p>
        )}
      </div>
    </form>
  );
};

export default Form;
