import './AboutCom2Box1.css'

const AboutCom2Box1 = (props) => {
  return (
    <>
        <div className='General'>
            <div className='namebirth'>
                <h2>{props.name}</h2>
                <p>{props.birthday}</p>
            </div>
            <p className='job'>{props.job}</p>
            <p className='rate'>{props.rate}</p>
        </div>
    </>
  )
}

export default AboutCom2Box1