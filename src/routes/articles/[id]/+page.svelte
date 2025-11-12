<script>
	import { page } from '$app/stores';
	import { onMount } from 'svelte';

	let article = null;
	let loading = true;
	let error = null;

	const articleId = $page.params.id;

	onMount(async () => {
		try {
			console.log('Fetching article ID:', articleId);

			const response = await fetch(`/api/articles/${articleId}`);

			if (response.ok) {
				article = await response.json();
				console.log('Loaded article:', article);
			} else {
				error = 'Article not found';
			}
		} catch (err) {
			error = err.message;
			console.error('Error:', err);
		} finally {
			loading = false;
		}
	});
</script>

<svelte:head>
	<title>{article ? article.title : 'Loading...'}</title>
</svelte:head>

<div class="mx-auto max-w-4xl p-8">
	{#if loading}
		<p class="text-gray-500">Loading article...</p>
	{:else if error}
		<div class="text-center">
			<p class="mb-4 text-xl text-red-500">😕 {error}</p>
			<a href="/articles" class="text-blue-600 hover:underline">← Back to articles</a>
		</div>
	{:else if article}
		<div class="mb-6">
      
			<a href="/articles" class="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800">
				<!-- Back to all articles link -->
				<span
					><svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						id="Arrow-Left-Alt-Fill--Streamline-Rounded-Fill-Material"
						height="24"
						width="24"
					>
						<desc> Arrow Left Alt Fill Streamline Icon: https://streamlinehq.com </desc>
						<path
							fill="#000000"
							d="m6.875 12.7499 3.675 3.675c0.15 0.15 0.2208 0.325 0.2125 0.525 -0.00835 0.2 -0.0875 0.375 -0.2375 0.525 -0.15 0.15 -0.325 0.225 -0.525 0.225s-0.375 -0.075 -0.525 -0.225l-4.95001 -4.95c-0.15 -0.15 -0.225 -0.325 -0.225 -0.525s0.075 -0.375 0.225 -0.525L9.5 6.4999c0.15 -0.15 0.325 -0.225 0.525 -0.225s0.375 0.075 0.525 0.225c0.15 0.15 0.225 0.32915 0.225 0.5375 0 0.20835 -0.075 0.3875 -0.225 0.5375l-3.675 3.675h12.4c0.21665 0 0.3958 0.07085 0.5375 0.2125 0.14165 0.14165 0.2125 0.32085 0.2125 0.5375 0 0.21665 -0.07085 0.39585 -0.2125 0.5375 -0.1417 0.14165 -0.32085 0.2125 -0.5375 0.2125h-12.4Z"
							stroke-width="0.5"
						></path>
					</svg></span
				> Back to all articles
			</a>
		</div>

		<article>
			<h1 class="mb-4 text-4xl font-bold">{article.title}</h1>

			<p class="mb-8 text-gray-500">
				<span class="inline-flex items-center gap-2">Published <span
						><svg
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
							id="Edit-Calendar-Fill--Streamline-Rounded-Fill-Material"
							height="24"
							width="24"
						>
							<desc> Edit Calendar Fill Streamline Icon: https://streamlinehq.com </desc>
							<path
								fill="#000000"
								d="M4.5 22c-0.4 0 -0.75 -0.15 -1.05 -0.45 -0.3 -0.3 -0.45 -0.65 -0.45 -1.05V5c0 -0.4 0.15 -0.75 0.45 -1.05C3.75 3.65 4.1 3.5 4.5 3.5h1.625V2.8c0 -0.226665 0.07665 -0.416665 0.23 -0.57 0.15335 -0.153335 0.34335 -0.23 0.57 -0.23 0.23365 0 0.4296 0.076665 0.58775 0.23s0.23725 0.343335 0.23725 0.57V3.5h8.5V2.8c0 -0.226665 0.07665 -0.416665 0.23 -0.57 0.15335 -0.153335 0.34335 -0.23 0.57 -0.23 0.23385 0 0.42975 0.076665 0.58775 0.23 0.15815 0.153335 0.23725 0.343335 0.23725 0.57V3.5H19.5c0.4 0 0.75 0.15 1.05 0.45 0.3 0.3 0.45 0.65 0.45 1.05v4.775c0 0.2125 -0.07235 0.3906 -0.217 0.53425 -0.1445 0.14385 -0.32365 0.21575 -0.5375 0.21575 -0.21365 0 -0.39135 -0.0725 -0.533 -0.2175 -0.14165 -0.14485 -0.2125 -0.32435 -0.2125 -0.5385V9.75H4.5V20.5h7.25c0.2125 0 0.39065 0.07235 0.5345 0.217 0.14365 0.1445 0.2155 0.32365 0.2155 0.5375 0 0.21365 -0.07185 0.39135 -0.2155 0.533 -0.14385 0.14165 -0.322 0.2125 -0.5345 0.2125H4.5Zm9.5 -0.75v-2.025c0 -0.09285 0.01665 -0.18265 0.05 -0.2695 0.03335 -0.087 0.09165 -0.17215 0.175 -0.2555l5.29025 -5.26925c0.15185 -0.152 0.3206 -0.26185 0.50625 -0.3295 0.18565 -0.0675 0.37015 -0.10125 0.5535 -0.10125 0.2 0 0.39165 0.0375 0.575 0.1125 0.18335 0.075 0.35 0.1875 0.5 0.3375l0.925 0.925c0.15 0.15 0.25835 0.31665 0.325 0.5 0.06665 0.18335 0.1 0.36665 0.1 0.55 0 0.18335 -0.0375 0.37085 -0.1125 0.5625 -0.075 0.19165 -0.18815 0.3635 -0.3395 0.5155L17.3 21.775c-0.08335 0.08335 -0.1685 0.14165 -0.2555 0.175 -0.08685 0.03335 -0.17665 0.05 -0.2695 0.05H14.75c-0.2125 0 -0.3906 -0.0719 -0.53425 -0.21575C14.0719 21.6406 14 21.4625 14 21.25Zm6.575 -4.85L21.5 15.425 20.575 14.5l-0.95 0.95 0.95 0.95Z"
								stroke-width="0.5"
							></path>
						</svg></span
					>:</span
				>
				{new Date(article.time_upload).toLocaleDateString('en-US', {
					year: 'numeric',
					month: 'long',
					day: 'numeric',
					hour: '2-digit',
					minute: '2-digit'
				})}
			</p>

			<!-- Full article content with styles -->
			<div class="article-content">
				{@html article.content}
			</div>
		</article>
	{/if}
</div>

<style>
	/* Style the article content when displaying */
	:global(.article-content h1) {
		font-size: 2.5em;
		font-weight: bold;
		margin: 1.5rem 0;
		color: #1a202c;
	}

	:global(.article-content h2) {
		font-size: 2em;
		font-weight: bold;
		margin: 1.25rem 0;
		color: #2d3748;
	}

	:global(.article-content h3) {
		font-size: 1.5em;
		font-weight: 600;
		margin: 1rem 0;
		color: #4a5568;
	}

	:global(.article-content p) {
		margin: 1rem 0;
		line-height: 1.8;
		color: #2d3748;
	}

	:global(.article-content strong) {
		font-weight: bold;
		color: #1a202c;
	}

	:global(.article-content em) {
		font-style: italic;
	}

	:global(.article-content ul) {
		list-style-type: disc;
		margin: 1rem 0;
		padding-left: 2rem;
	}

	:global(.article-content ol) {
		list-style-type: decimal;
		margin: 1rem 0;
		padding-left: 2rem;
	}

	:global(.article-content li) {
		margin: 0.5rem 0;
		line-height: 1.6;
	}

	:global(.article-content blockquote) {
		border-left: 4px solid #cbd5e0;
		padding-left: 1rem;
		margin: 1rem 0;
		font-style: italic;
		color: #4a5568;
	}

	:global(.article-content code) {
		background: #f7fafc;
		padding: 0.2rem 0.4rem;
		border-radius: 0.25rem;
		font-family: monospace;
		font-size: 0.9em;
	}
</style>
