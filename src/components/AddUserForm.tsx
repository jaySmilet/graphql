import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const ADD_USER = gql`
  mutation AddUser($name: String!, $email: String!) {
    addUser(name: $name, email: $email) {
      id
      name
      email
    }
  }
`;

type AddUserData = {
  addUser: {
    id: string;
    name: string;
    email: string;
  };
};

const AddUserForm = () => {
  const [addUser, { loading, error, data }] =
    useMutation<AddUserData>(ADD_USER);

  const handleSubmit = () => {
    addUser({
      variables: { name: "Joker", email: "joker@gmail.com" },
      refetchQueries: ["GetUsers"],
    });
  };
  if (loading) return <p>Adding User...</p>;
  if (error) return <p>Error : {error.message}</p>;
  return (
    <div>
      <button onClick={handleSubmit}>Add User</button>
      {data?.addUser && <p> User Added : {data.addUser.name}</p>}
    </div>
  );
};

export default AddUserForm;
