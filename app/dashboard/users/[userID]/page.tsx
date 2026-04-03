type Props = {
  params: string;
};

const UserDetail = async ({
  params,
}: {
  params: Promise<{ userID: string }>;
}) => {
  const { userID } = await params;

  return (
    <>
      <div>user id {userID}</div>
    </>
  );
};

export default UserDetail;
