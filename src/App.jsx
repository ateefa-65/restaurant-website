import './App.css'
import Layout from './components/layout/Layout';
import Home from './components/sections/Home';
import About from './components/sections/About';
import Menu from './components/sections/Menu';
import Contact from './components/sections/Contact';
function App() {
  return (
    <>
    <Layout>
    <Home/>
    <About/>
    <Menu/>
    <Contact/>
    </Layout>
    </>
    )
    }
export default App;
          