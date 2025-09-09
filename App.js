import {Routes,Route} from 'react-router-dom';
import Home from './Home';
import Stats from './Stats';
import Redirect from './Redirect';
export default function App(){
  return(
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/stats" element={<Stats/>}/>
      <Route path="/:code" element={<Redirect/>}/>
    </Routes>
  );
}