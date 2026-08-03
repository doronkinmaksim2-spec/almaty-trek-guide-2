import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Overview } from './components/Overview';
import InteractiveMap from './components/InteractiveMap';
import { Stages } from './components/Stages';
import { Gear } from './components/Gear';
import { Safety } from './components/Safety';
import { Logistics } from './components/Logistics';
import { SoloGroup } from './components/SoloGroup';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main>
        <Overview />
        <InteractiveMap />
        <Stages />
        <Gear />
        <Safety />
        <Logistics />
        <SoloGroup />
      </main>
      <Footer />
    </div>
  );
}

export default App;
