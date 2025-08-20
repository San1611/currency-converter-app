import React, { useState } from "react";
import {countryList} from '../assets/countryList';




const CountryDropdown = () => {

  return(
    <>
        <option value="">--Choose a country--</option>
        {Object.entries(countryList).map(([currency, code]) => (
          <option key={currency} value={currency}>
          {currency} ({countryList[currency]})
          </option>
        ))}
    </>
  );
};

export default CountryDropdown;
