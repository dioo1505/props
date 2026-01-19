import { IoIosPlanet } from 'react-icons/io';
import first from './assets/coffee-first.jpg';
import CoffeeBuild from './components/coffeeBuild/CoffeeBuild';
import { FaPaperPlane, FaPlaneArrival } from 'react-icons/fa';

const icons = [<IoIosPlanet />, <FaPaperPlane />, <FaPlaneArrival />];

const coffees = [
  {
    thumbnail: first,
    title: 'Tea Paper Cup',
    price: '$ 46.00',
  },
  {
    thumbnail: first,
    title: 'Coco Cup',
    price: '$ 46.00',
  },
  {
    thumbnail: first,
    title: 'Paper Pouch',
    price: '$ 46.00',
  },
  {
    thumbnail: first,
    title: 'Coffee Cup',
    price: '$ 46.00',
  },
];

const App = () => {
  return (
    <div>
      <CoffeeBuild
        title={'Coffee Build Your Base'}
        subtitle={'What Happens Here'}
        coffee={coffees}
        icons={icons}
      />
    </div>
  );
};

export default App;
