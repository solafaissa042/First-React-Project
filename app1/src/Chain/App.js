import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import {Header, Footer, Container} from './Sections/index'
import {Home, Services, About/* , Pricing */, Contact} from './Pages/index'

const App = () => {
  return (
    <>
       <div className="body">
            <Router>
                    <Header />
                    <Container>
                        <Routes>
                            <Route path='/' element={<Home />} />
                            <Route path='/Services' element={<Services />} />
                            <Route path='/About' element={<About />} />
                            {/* <Route path='/Pricing' element={<Pricing />} /> */}
                            <Route path='/Contact' element={<Contact />} />
                        </Routes>
                    </Container>
                    <Footer />
            </Router>
       </div>
    </>
  )
}

export default App