
export default function InputForm({nameValue, nameField, step, onChange}){
    return <>
        <p>
            <label>{nameField}</label>
            <input type="number" step={step} name={nameValue} onChange={onChange}/>
        </p>
    </>
}