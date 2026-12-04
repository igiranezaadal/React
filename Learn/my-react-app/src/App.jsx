import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Food from './Food.jsx';
import Student from './Students.jsx';
import Card from './Card.jsx';
import Counter from './Counter.jsx'
import Button from './Button.jsx';
import CustomHook from './CustomHook.jsx';
import { Routes, Route, Links } from 'react-router-dom';
import {FetchedApi } from './Components/FetchedApi.jsx';


function App() {
  return(
    <>
      {/* <Header/> */}
      {/* <Food/> */}
      {/* <Card/> */}
      {/* <Counter/> */}
      {/* <Button/> */}
      {/* <Student name='Igraneza Rukamba Adal' age={34} status={false} /> */}
{/*       
      <nav>
        <Links to='/CustomHook'>Home</Links>
        <Links to='/FetchedApi'>Fetched API</Links>
      </nav> */}

      {/* <main>
        <Routes>
          <Route path='/*' element={<CustomHook/>} />
          <Route path='/FetchedApi' element={<FetchedApi/>} />
        </Routes>
      </main> */}


      <CustomHook />

      {/* <Footer/> */}

    </>
  );
}

export default App
