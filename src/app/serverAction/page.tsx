import { getServerSession } from 'next-auth';
import ServerActionCard from '@/components/organisms/serverActionCard';
// import UserButton from '../../components/molecules/UserNameButton/userButton';

// this is an example of a page using server action:
const ServerActionPage = async () => {
  const getUser = async () => {
    'use server';

    const session = await getServerSession();
    return session?.user?.name || 'Not logged in';
  };

  return <ServerActionCard getUserAction={getUser} />;
};

export default ServerActionPage;
