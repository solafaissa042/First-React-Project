import './HomeCom.css'
import sliderdec from '../../assets/sliderdec.png'
import {Button} from '../index'

const HomeCom = () => {
  return (
    <>
      <div className='HomeContainer'>
          <div className='Part1'>
              <h2>Get The Latest App From App Stores</h2>
              <p>Chain App Dev is an app landing page HTML5 template based on Bootstrap v5.1.3 CSS layout provided by TemplateMo, a great website to download free CSS templates.</p>
              <div>
                <Button>Free Quate</Button>
              </div>
          </div>
          <div className='image'>
            <img src={sliderdec} alt=''/>
          </div>
      </div>
    </>
  )
}

export default HomeCom