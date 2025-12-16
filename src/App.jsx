import Navbar from './component/Navbar'
import Newspage from'./page/Newspage'
import Catagary from'./component/Catagary'
import Footer from './component/Footer'

import './App.css'

function App() {
  
  return (
    <>
      <Navbar className="sticky top-0 z-20" />
      <Catagary className="sticky top-14 z-10 py-10 bg-base-200" />
      <Newspage className="pb-10" />
      <Footer />
    </>
  );
}

export default App;

