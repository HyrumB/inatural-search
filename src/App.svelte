<script lang="ts">

  import Header from "./components/header.svelte";
  import Footer from "./components/footer.svelte";

  import PlaceList from "./components/placeList.svelte";
  import CardContainer from "./components/cardContainer.svelte";
  import SearchForm from "./components/searchForm.svelte";
  
</script>

<Header title="iNaturalist search site" />
<main>
  <PlaceList />
  <div class="right-panel">
    <SearchForm />
    <CardContainer />
  </div>
</main>
<Footer />

<style>

main {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 1.5rem;
  padding: 1.5rem;
}

PlaceList, .place-list {
  flex: 0 0 280px;
}

.right-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

</style>
