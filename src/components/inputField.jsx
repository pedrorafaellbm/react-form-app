const inputField = (props) => {
    return (
        <>
            <label htmlFor="" className='form-lable'>{props.label}</label>
            <input type={props.type} name={props.name} id={props.name} className='form-control' />
        </>
    )
}

export default inputField;