async function fetchData() {
    console.log("Start fetching data...");

    const response = await fetch('a.json'); 
    const a2 = await response.json();

    console.log("Fetched Data:", a2);
    console.log("Data fetching complete. This message runs after data is fetched.");
}

fetchData();

