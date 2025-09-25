import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import React from "react";

const GET_COUNTRY = gql`
  query GetCountry($code: ID!) {
    country(code: $code) {
      name
      capital
      currency
      emoji
    }
  }
`;

type CountryData = {
  country: {
    name: string;
    capital: string;
    currency: string;
    emoji: string;
  };
};

const Country = ({ code }: { code: string }) => {
  const { loading, error, data } = useQuery<CountryData>(GET_COUNTRY, {
    variables: { code },
  });
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h2>
        {data?.country.emoji} {data?.country.name}
      </h2>
      <p>Capital: {data?.country.capital}</p>
      <p>Currency: {data?.country.currency}</p>
    </div>
  );
};

export default Country;
