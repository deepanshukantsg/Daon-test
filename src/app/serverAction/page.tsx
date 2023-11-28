import { getServerSession } from 'next-auth';
import ServerActionCard from '@/components/organisms/serverActionCard';
import PageInfo from '@/components/molecules/PageInfo';

// this is an example of a page using server action:
const ServerActionPage = async () => {
  const getUser = async () => {
    'use server';

    const session = await getServerSession();
    return session?.user?.name || 'Not logged in';
  };

  return (
    <>
      <PageInfo
        pageName="Server Action Page"
        pageDescription="This is an example of a page using server action"
      />
      <ServerActionCard getUserAction={getUser} />
    </>
  );
};

export default ServerActionPage;
