import { getServerSession } from 'next-auth';
import UserButton from './userButton';

// this is an example of a page using server action:
const ServerActionPage = async () => {
  const getUser = async () => {
    'use server';

    const session = await getServerSession();
    return session?.user?.name || 'Not logged in';
  };

  return <UserButton getUserAction={getUser} />;
};

export default ServerActionPage;
