import './AboutCom1.css'
import AboutCom1Item from '../../Arrays/AboutCom1Item'
import {AboutCom1Box, Button} from '../index'
import aboutrightdec from './aboutrightdec.png'

const AboutCom1 = () => {


    const AboutCom1Boxs=AboutCom1Item.map(AboutCom1box=>{
        return <AboutCom1Box  key={AboutCom1box.id} title={AboutCom1box.title} paragraph={AboutCom1box.paragraph}/>
    })
  return (
    <div>
        <div className='AboutCom1Container'>
            <div className='AboutCom1GeneralBox'>
                <h2>About <span>What</span> We Do & <span>Who</span> We Are</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eismod tempor incididunt ut labore et dolore magna.
                Lorem ipsum dolor sit amet.
                </p>
                <div className='AboutCom1Box'>{AboutCom1Boxs}</div>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eismod tempor incididunt ut labore et dolore magna.
                Lorem ipsum dolor sit amet.
                </p>
                <Button>Start 14-Day Free Trial</Button>
            </div>
            <div className='AboutCom1Image'>
                <img src={aboutrightdec} />
            </div>
        </div>
    </div>
  )
}

export default AboutCom1