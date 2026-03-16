<script>
  import { onMount } from "svelte";
  import { location } from "../js/stores.js";

  let places = [];
  let loading = false;
  let error = null;

  async function fetchNearbyPlaces() {
    loading = true;
    error = null;

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const params = new URLSearchParams({
          nelat: latitude + 0.5,
          nelng: longitude + 0.5,
          swlat: latitude - 0.5,
          swlng: longitude - 0.5,
        });

        const res = await fetch(
          `https://api.inaturalist.org/v1/places/nearby/?${params}`,
        );
        const data = await res.json();

        places = [
          ...(data.results.standard ?? []),
          ...(data.results.community ?? []),
        ];
        loading = false;
      },
      () => {
        error = "Could not get your location.";
        loading = false;
      },
    );
  }

  onMount(fetchNearbyPlaces);
</script>

<div>
  <h2>Nearby Places</h2>

  {#if loading}
    <p>Loading...</p>
  {:else}
    <ul>
      <button type="button" on:click={() => location.set(null)}>
        Nowhere </button>
      {#each places as place}
        <button type="button" on:click={() => location.set(place.id)}>
          {place.display_name ?? place.name}
        </button>
      {/each}
    </ul>
  {/if}
</div>

<style>
  ul {
    display: flex;
    flex-direction: column;
    list-style-type: none;
    padding: 0;
  }

  li {
    cursor: pointer;
    padding: 6px 8px;
    border-radius: 4px;
  }

  button:hover {
    text-decoration: underline;
    background: darkcyan;
    color: black;
  }
</style>
