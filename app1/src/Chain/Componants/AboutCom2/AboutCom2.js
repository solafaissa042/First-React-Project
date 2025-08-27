import './AboutCom2.css'
import AboutCom2Box1item from '../../Arrays/AboutCom2Box1item'
import AboutCom2Box2item from '../../Arrays/AboutCom2Box2item'
import {AboutCom2Box1, AboutCom2Box2} from '../index'

const AboutCom2 = () => {

  const AboutCom2Boxs1= AboutCom2Box1item.map(AboutCom2box1=>{
    return <AboutCom2Box1 key={AboutCom2box1.id} name={AboutCom2box1.name} birthday={AboutCom2box1.birthday} job={AboutCom2box1.job} rate={AboutCom2box1.rate}/>
  })

  const AboutCom2Boxs2= AboutCom2Box2item.map(AboutCom2box2=>{
    return <AboutCom2Box2 key={AboutCom2box2.id} opnion={AboutCom2box2.opnion} img={AboutCom2box2.img} job={AboutCom2box2.job} name={AboutCom2box2.name}/>
  })



  return (
    <>
      <div className='AboutCom2Container'>
        <div className='AboutCom2Text'>
          <h2>Check What <span>The Clients Say</span> About Our App Dev</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eismod tempor incididunt ut labore et dolore magna.</p>
        </div>
        <div className='AboutCom2Box'>
          <div className='AboutCom2Box1'>{AboutCom2Boxs1}</div>
          <div className='AboutCom2Box2'>{AboutCom2Boxs2}</div>
        </div>
      </div>
    </>
  )
}

export default AboutCom2