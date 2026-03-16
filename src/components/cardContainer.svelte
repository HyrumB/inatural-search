<script>
  import { searchResults } from "../js/stores.js";
  import Card from "./card.svelte";

  // makes sure there is accually something in the store
  $effect(() => {
    console.log("the results are in:", $searchResults);
  });
</script>

<div class="card_container">
  {#if $searchResults.length > 0}
    {#each $searchResults as { record }}
      <Card {record} />
    {/each}
  {:else}
    <p>Search for something!!</p>
  {/if}
</div>

<style>
  .card_container {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    p{
      text-align: center;
    }
  }
</style>