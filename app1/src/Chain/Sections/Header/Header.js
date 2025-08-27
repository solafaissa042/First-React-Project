import './Header.css'
import {Link} from 'react-router-dom'
import logo from '../../assets/logo.png'
import { NavItem } from '../../Componants/index'

const Header = () => {
  return (
    <>
        <div className='header'>
            <div className='logo'>
                <img src={logo} alt=''/>
            </div>
            <ul>
                <NavItem><Link to="/" className='nav-link '>Home</Link></NavItem>
                <NavItem><Link to="/Services" className='nav-link '>Services</Link></NavItem>
                <NavItem><Link to="/About" className='nav-link '>About</Link></NavItem>
                {/* <NavItem><Link to="/Pricing" className='nav-link '>Pricing</Link></NavItem> */}
                <NavItem><Link to="/Contact" className='nav-link '>Contact</Link></NavItem>
            </ul>
        </div>
    </>
  )
}

export default Header