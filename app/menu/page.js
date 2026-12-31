import Header from '../../components/Header';
import Footer from '../../components/Footer';
import MenuBook from '../../components/MenuBook';
import { getSite } from '../../lib/data';

export const metadata = { title: 'Bee Cafe menu' };

export default function Menu() {
  const { categories } = getSite();
  return (
    <>
      <Header />
      <MenuBook cats={categories} />
      <Footer />
    </>
  );
}
