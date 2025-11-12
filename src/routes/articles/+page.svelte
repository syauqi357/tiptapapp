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

<div class="mx-auto max-w-4xl p-8">
	<a
		href="../"
		class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white shadow-md transition-all duration-200 hover:bg-blue-700 hover:shadow-lg"
	>
		<span></span> back to home</a
	>
	<h1 class="mb-8 text-4xl font-bold">All Articles</h1>

	{#if loading}
		<p class="text-gray-500">Loading articles...</p>
	{:else if error}
		<p class="text-red-500">Error: {error}</p>
	{:else if articles.length === 0}
		<p class="text-gray-500">
			No articles yet. <a href="/" class="text-blue-600 underline">Create one!</a>
		</p>
	{:else}
		<div class="space-y-6">
			{#each articles as article}
				<article class="rounded-lg border border-gray-300 p-6 transition-shadow hover:shadow-lg">
					<h2 class="mb-2 text-2xl font-bold">
						{article.title}
					</h2>

					<p class="mb-4 text-sm text-gray-500">
						{new Date(article.time_upload).toLocaleDateString()}
					</p>

					<div class="text-gray-700">
						{@html article.content.substring(0, 200)}...
					</div>

					<a
						href="/articles/{article.id}"
						class="mt-4 inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
					>
						Read more →
					</a>
				</article>
			{/each}
		</div>
	{/if}
</div>
