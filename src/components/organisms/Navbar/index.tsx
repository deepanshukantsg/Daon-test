import { getNavigation } from '@/lib/sanity/navigation';
import NavbarClient from './NavbarClient';

const Navbar = async () => {
  const navigation = await getNavigation();

  return <NavbarClient navigation={navigation} />;
};

export default Navbar;
