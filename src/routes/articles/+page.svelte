<script>
  import { onMount } from 'svelte';
  
  let articles = [];
  let loading = true;
  let error = null;

  onMount(async () => {
    try {
      const response = await fetch('/api/articles');
      
      if (response.ok) {
        articles = await response.json();
        console.log('Loaded articles:', articles);
      } else {
        error = 'Failed to load articles';
      }
    } catch (err) {
      error = err.message;
      console.error('Fetch error:', err);
    } finally {
      loading = false;
    }
  });
</script>

<div class="max-w-4xl mx-auto p-8">
  <h1 class="text-4xl font-bold mb-8">All Articles</h1>

  {#if loading}
    <p class="text-gray-500">Loading articles...</p>
  {:else if error}
    <p class="text-red-500">Error: {error}</p>
  {:else if articles.length === 0}
    <p class="text-gray-500">No articles yet. <a href="/" class="text-blue-600 underline">Create one!</a></p>
  {:else}
    <div class="space-y-6">
      {#each articles as article}
        <article class="border border-gray-300 rounded-lg p-6 hover:shadow-lg transition-shadow">
          <h2 class="text-2xl font-bold mb-2">
            {article.title}
          </h2>
          
          <p class="text-sm text-gray-500 mb-4">
            {new Date(article.time_upload).toLocaleDateString()}
          </p>
          
          <div class="text-gray-700">
            {@html article.content.substring(0, 200)}...
          </div>
          
          <a 
            href="/articles/{article.id}" 
            class="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Read more →
          </a>
        </article>
      {/each}
    </div>
  {/if}
</div>