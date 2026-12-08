import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Programme from './pages/Programme.jsx';
import Admissions from './pages/Admissions.jsx';
import Placements from './pages/Placements.jsx';
import Faculty from './pages/Faculty.jsx';
import CampusLife from './pages/CampusLife.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="mba" element={<Programme />} />
        <Route path="admissions" element={<Admissions />} />
        <Route path="placements" element={<Placements />} />
        <Route path="faculty" element={<Faculty />} />
        <Route path="campus-life" element={<CampusLife />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
