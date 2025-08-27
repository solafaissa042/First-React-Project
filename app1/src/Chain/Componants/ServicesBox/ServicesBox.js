import Button from '../Button/Button'
import './ServicesBox.css'

const ServicesBox = (props) => {
  return (
    <>
        <div className='ServicesBoxContainer'>
            <div><img src={props.icon} /></div>
            <h2>{props.title}</h2>
            <p>{props.paragraph}</p>
            <Button>{props.button1}</Button>
        </div>
    </>
  )
}

export default ServicesBox