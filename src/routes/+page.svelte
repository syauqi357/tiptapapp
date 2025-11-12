<script>
	import TipTap from '$lib/TipTap.svelte';
	
	let title = '';
	let content = ''; // This will auto-update!
	let saving = false;

	async function saveArticle() {
		// content is already updated automatically!
		const response = await fetch('/api/articles', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ title, content })
		});
		// ... handle response
	}
</script>

<div class="flex justify-between items-center mb-6">
    <h1 class="text-3xl font-bold">Create Article</h1>
    <a 
      href="/articles" 
      class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
    >
      View All Articles →
    </a>
  </div>
<TipTap bind:content />
<!-- <button on:click={saveArticle}>Save</button> -->