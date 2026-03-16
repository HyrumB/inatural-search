<script>
  let { record } = $props();
</script>

 
<div class="card">
  {#if record}
  <!-- {JSON.stringify(record)} -->
  <img src={record.default_photo?.url} alt={`Photo of ${record.name}`} />

  <div>
    <p>{record.name}</p>
  </div>
  {/if}
</div>

<style>
  .card {
    border: 1px solid #ccc;
    border-radius: 4px;
    padding: 10px;
    margin: 10px;
    width: 200px;
    text-align: center;
  }

</style>