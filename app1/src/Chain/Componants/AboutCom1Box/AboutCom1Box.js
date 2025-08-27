import './AboutCom1Box.css'

const AboutCom1Box = (props) => {
  return (
    <>
        <div className='AboutCom1BoxContainer'>
            <h4>{props.title}</h4>
            <p>{props.paragraph}</p>
        </div>
    </>
  )
}

export default AboutCom1Box