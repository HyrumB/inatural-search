<script>
  import { searchResults } from "../js/stores.js";
  import { location } from "../js/stores.js";

  let results = $state([]);

  function getSearchResults(event) {
    event.preventDefault(); // stop page reload

    const query = event.target.search.value;
    // console.log(query);
    // console.log($location);

    if ($location) {
      console.log(`https://api.inaturalist.org/v1/Search/?q=${query}&place_id=${$location}&sources=taxa`);
      
      fetch(`https://api.inaturalist.org/v1/Search/?q=${query}&place_id=${$location}&sources=taxa`,)
        .then((response) => response.json())
        .then((data) => {
          $searchResults = data.results;
        });

    } else {
      fetch(`https://api.inaturalist.org/v1/Search/?q=${query}&sources=taxa`,)
        .then((response) => response.json())
        .then((data) => {
          $searchResults = data.results;
          // console.log($searchResults);
        });
    }
  }
</script>

<form onsubmit={getSearchResults}>
  <input type="text" name="search" placeholder="Search" />
  <button type="submit">Search</button>
</form>
