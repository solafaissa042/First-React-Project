import './ServicesCom.css'
import {Link} from 'react-router-dom'
import ServicesBoxItem from '../../Arrays/ServicesBoxItem'
import {ServicesBox} from '../index'

const ServicesCom = () => {


    const boxs=ServicesBoxItem.map(box=>{
        return <ServicesBox key={box.id} icon={box.icon} title={box.title} paragraph={box.paragraph} button1={box.button1} />
    })
        

  return (
    <>
        <div className='ServicesContainer'>
            <div className='ServicesText'>
                <h2>Amazing <span>Services & Features</span> For You</h2>
                <p>If you need the greatest collection of HTML templates for your business, please visit <Link className='link' to='#'>TopCSS</Link> Blog. If you need to have a contact form PHP script, go to our <Link className='link' to='#'>contact page</Link> for more information.</p>
            </div>
            <div  className='ServicesBox'>
                {boxs}
            </div>
        </div>
    </>
  )
}

export default ServicesCom