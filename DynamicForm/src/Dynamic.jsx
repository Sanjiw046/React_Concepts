import React, { useState } from "react";
import "./App.css";

const Dynamic = () => {
  const inputTypes = [
    "text",
    "email",
    "password",
    "radio",
    "checkbox",
    "textarea", 
    "file",     
    "image",    
    "submit",
  ];

  const [formMeta, setFormMeta] = useState({
    formName: "",
    formDescription: "",
  });

  const [fieldConfig, setFieldConfig] = useState({
    type: "text",
    label: "" || [],
    group: '',
  });


  const handleChange =(e)=>{
    const {name,value} = e.target;
    setFieldConfig({...fieldConfig,[name]:value})
  }

  const [selectedInputs, setSelectedInputs] = useState([]);

  // Add input
  const handleAddInput = () => {
    if (!fieldConfig.label) return alert("Please enter a label!");

    const newInput = {
      label: fieldConfig.label,
      type: fieldConfig.type,
      group:
        fieldConfig.type === "radio" || fieldConfig.type === "checkbox"
          ? fieldConfig.group || fieldConfig.label
          : fieldConfig.label,
    };

    setSelectedInputs([...selectedInputs, newInput]);

    setFieldConfig((prev) => ({
      ...prev,
      label: "", // reset label
      ...(prev.type !== "radio" && prev.type !== "checkbox"
        ? { group: "" } // reset group only if not radio/checkbox
        : {}),
    }));
  };

  return (
    <div className="page">
      {/* LEFT SIDE - Input options */}
      <div className="left">
        <h3>Form Settings</h3>

        {/* Form Name */}
        <input
          type="text"
          placeholder="Enter form name"
          value={formMeta.formName}
          onChange={(e) =>
            setFormMeta({ ...formMeta, formName: e.target.value })
          }
        />

        {/* Form Description */}
        <textarea
          placeholder="Enter form description"
          value={formMeta.formDescription}
          onChange={(e) =>
            setFormMeta({ ...formMeta, formDescription: e.target.value })
          }
        />

        <h3>Add Input Field</h3>

        {/* Dropdown for input types */}
        <select
          name="type"
          value={fieldConfig.type}
          onChange={handleChange}
        >
          {inputTypes.map((type, i) => (
            <option key={i} value={type}>
              {type}
            </option>
          ))}
        </select>

        {/* Label input */}
        <input
          type="text"
          name="label"
          placeholder="Enter label"
          value={fieldConfig.label}
          onChange={handleChange}
          
        />

        {/* Group name input (only for radio/checkbox) */}
        {(fieldConfig.type === "radio" || fieldConfig.type === "checkbox") && (
          <input
            type="text"
            placeholder="Enter group name"
            name='group'
            value={fieldConfig.group}
            onChange={handleChange}
          />
        )}

        <button onClick={handleAddInput}>Add Field</button>
      </div>

      {/* RIGHT SIDE - Dynamic Form */}
      <div className="right">
        <h3>{formMeta.formName || "Dynamic Form"}</h3>
        {formMeta.formDescription && <p>{formMeta.formDescription}</p>}
        <form>
          {selectedInputs.map((input, i) => (
            <div key={i} className="form-field">
              {input.type !== "submit" && input.type !== "image" && (
                <label>{input.label}</label>
              )}

              {input.type === "textarea" ? (
                <textarea name={input.group}></textarea>
              ) : input.type === "image" ? (
                <input type="file" accept="image/*" name={input.group} />
              ) : input.type === "file" ? (
                <input type="file" name={input.group} />
              ) : (
                <input
                  type={input.type}
                  name={input.group}
                  value={input.type === "submit" ? input.label : undefined}
                />
              )}
            </div>
          ))}
        </form>
      </div>
    </div>
  );
};

export default Dynamic;
