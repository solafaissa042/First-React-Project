import './ContactCom.css'
import {ContactComBox} from '../index'
import ContactComBoxsItem from '../../Arrays/ContactComBoxsItem'


const ContactCom = () => {

    const ContactComBoxs=ContactComBoxsItem.map(ContactCombox=>{
        return <ContactComBox key={ContactCombox.id} item1={ContactCombox.item1} item2={ContactCombox.item2} item3={ContactCombox.item3} item4={ContactCombox.item4}/>
    })
  return (
    <div>
        <div className='ContactComContainer'>
            <h2 className='h'>Join Our Mailing List To Receive The News & Latest Trends</h2>
            <div className='Email'>
                <input type='text' placeholder='Email Address'/>
                <button>Subscribe Now</button>
            </div>
            <div className='ContactComBoxs'>
                {ContactComBoxs}
            </div>
        </div>
    </div>
  )
}

export default ContactCom