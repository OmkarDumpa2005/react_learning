import { useEffect, useState } from "react"; 

function useCurrencyInfo(currency) {
    const [data, setData] = useState({});

    useEffect(() => {
        // Use backticks (`) and ${} for dynamic URL
        fetch(`https://v6.exchangerate-api.com/v6/c177c7fca0c650629dbc054d/latest/${currency}`)
            .then((res) => res.json())
            .then((res) => setData(res[ "conversion_rates" ]))
            .catch((err) => console.log("Error fetching currency: ", err)); 
    }, [currency]);

    return data;
}

export default useCurrencyInfo;