const InputField = ({
    label,
    name,
    value,
    onChange,
    type = "text"
}) => {
    return (
        <div className="hs-edit-group">

            <label>{label}</label>

            <input
                className="hs-edit-input"
                type={type}
                name={name}
                value={value}
                onChange={onChange}
            />

        </div>
    );
};

export default InputField;