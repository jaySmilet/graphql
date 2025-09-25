import { gql } from "@apollo/client";
import "./App.css";
import { useQuery } from "@apollo/client/react";
import Country from "./components/Country";
import AddUserForm from "./components/AddUserForm";

const GET_COUNTRIES = gql`
  query {
    countries {
      code
      name
      capital
      emoji
    }
  }
`;

function App() {
  const { loading, error, data } = useQuery(GET_COUNTRIES);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;
  return (
    <ul>
      {data && (data as { countries: any[] }).countries
        ? (data as { countries: any[] }).countries
            .slice(0, 10)
            .map((country: any) => (
              <li key={country.code}>
                {country.name} - {country.capital} - {country.emoji}
              </li>
            ))
        : null}
      <div>
        <p>Country</p>
        <Country code="AE" />
      </div>
      <div>
        <p>Add User</p>
        <div>
          <AddUserForm />
        </div>
      </div>
    </ul>
  );
}

export default App;
