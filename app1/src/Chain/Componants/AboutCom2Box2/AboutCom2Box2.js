import './AboutCom2Box2.css'

const AboutCom2Box2 = (props) => {
  return (
    <div>
        <div className='general1'>
            <div className='opnion'>{props.opnion}</div>
            <div className='info'>
                <img src={props.img}/>
                <div className='info1'>
                    <h2 className='name'>{props.name}</h2>
                    <p className='job'>{props.job}</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AboutCom2Box2