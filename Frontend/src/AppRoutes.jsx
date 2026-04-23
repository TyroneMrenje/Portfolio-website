import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import FrontPage from './Pages/frontPage'
import Resume from './Pages/Resume'
import About from './Pages/About'
import Layout from './Pages/layout'

export default function AppRoutes() {
    const location = useLocation()
    return(
        <AnimatePresence mode='wait'>
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Layout />}/>
                <Route index element={ < FrontPage />}/>
                <Route path="/contact" element={<Resume />}/>
                <Route  path="/about" element={<About />}/>
            </Routes>
        </AnimatePresence>
    )
}