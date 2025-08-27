import './ContactComBox.css'

const ContactComBox = (props) => {
  return (
    <>
        <div className='ContactComBox'>
            <h2>{props.item1}</h2>
            <p>{props.item2}</p>
            <p>{props.item3}</p>
            <p>{props.item4}</p>
        </div>
    </>
  )
}

export default ContactComBox