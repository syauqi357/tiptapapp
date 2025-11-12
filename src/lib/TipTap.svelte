<script>
	import { onMount, onDestroy } from 'svelte';
	import { Editor } from '@tiptap/core';
	import StarterKit from '@tiptap/starter-kit';

	let element;
	let editor;
	let title = '';
	let saving = false;

	onMount(() => {
		editor = new Editor({
			element: element,
			extensions: [StarterKit],
			content: '<p>Start typing here... </p>',
			onTransaction: () => {
				// force re-render so `editor.isActive` works as expected
				editor = editor;
			},
		});
	});

	onDestroy(() => {
		if (editor) {
			editor.destroy();
		}
	});

     async function saveArticle() {
    if (!title || !editor) {
      alert('Please add a title!');
      return;
    }

    saving = true;
    
    const content = editor.getHTML();
    
    try {
      const response = await fetch('/api/articles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title: title,
          content: content
        })
      });

      const result = await response.json();
      
      if (response.ok) {
        alert('Article saved successfully!');
        // Optional: redirect or clear form
        title = '';
        editor.commands.setContent('<p>Start typing...</p>');
      } else {
        alert('Error: ' + result.error);
      }
    } catch (error) {
      alert('Failed to save: ' + error.message);
    } finally {
      saving = false;
    }
  }
</script>

<div class="min-h-screen p-4 sm:p-8 flex flex-col items-center">
	<div class="w-full max-w-4xl">
		<div class="flex justify-between items-center mb-6">
			<h1 class="text-3xl font-bold text-gray-800">Create Article</h1>
			<button
				on:click={saveArticle}
				disabled={saving}
				class="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
			>
				{saving ? 'Saving...' : 'Save Article'}
			</button>
		</div>

		<div class="bg-white rounded-lg shadow-lg">
			<!-- Toolbar -->
			{#if editor}
				<div
					class="border-b border-gray-200 bg-gray-50 p-2 flex gap-1 sm:gap-2 flex-wrap rounded-t-lg"
				>
					<button
						on:click={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
						class="px-3 py-1.5 rounded border transition-colors {editor.isActive('heading', {
							level: 1
						})
							? 'bg-blue-600 text-white border-blue-600'
							: 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'}"
					>
						H1
					</button>
					<button
						on:click={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
						class="px-3 py-1.5 rounded border transition-colors {editor.isActive('heading', {
							level: 2
						})
							? 'bg-blue-600 text-white border-blue-600'
							: 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'}"
					>
						H2
					</button>
					<button
						on:click={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
						class="px-3 py-1.5 rounded border transition-colors {editor.isActive('heading', {
							level: 3
						})
							? 'bg-blue-600 text-white border-blue-600'
							: 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'}"
					>
						H3
					</button>
					<button
						on:click={() => editor.chain().focus().setParagraph().run()}
						class="px-3 py-1.5 rounded border transition-colors {editor.isActive('paragraph')
							? 'bg-blue-600 text-white border-blue-600'
							: 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'}"
					>
						Paragraph
					</button>

					<div class="w-px bg-gray-300 mx-1"></div>

					<button
						on:click={() => editor.chain().focus().toggleBold().run()}
						class="px-3 py-1.5 rounded border font-bold transition-colors {editor.isActive('bold')
							? 'bg-blue-600 text-white border-blue-600'
							: 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'}"
					>
						B
					</button>
					<button
						on:click={() => editor.chain().focus().toggleItalic().run()}
						class="px-3 py-1.5 rounded border italic transition-colors {editor.isActive('italic')
							? 'bg-blue-600 text-white border-blue-600'
							: 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'}"
					>
						I
					</button>
					<button
						on:click={() => editor.chain().focus().toggleBulletList().run()}
						class="px-3 py-1.5 rounded border transition-colors {editor.isActive('bulletList')
							? 'bg-blue-600 text-white border-blue-600'
							: 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'}"
					>
						• List
					</button>
				</div>
			{/if}

			<!-- Editor Area -->
			<div class="p-6 sm:p-10">
				<input
					type="text"
					bind:value={title}
					placeholder="Article Title"
					class="w-full text-4xl font-bold mb-6 focus:outline-none placeholder-gray-400 bg-gray-50 rounded-lg p-2"
				/>
				<div bind:this={element} class="min-h-[400px]" />
			</div>
		</div>
	</div>
</div>

<style>
	/* Custom styles for the editor content */
	:global(.tiptap) {
		outline: none;
	}
	
	:global(.tiptap h1) {
		font-size: 2em;
		font-weight: bold;
		margin: 1rem 0;
	}
	
	:global(.tiptap h2) {
		font-size: 1.5em;
		font-weight: bold;
		margin: 0.875rem 0;
	}
	
	:global(.tiptap h3) {
		font-size: 1.25em;
		font-weight: 600;
		margin: 0.75rem 0;
	}
	
	:global(.tiptap p) {
		margin: 0.5rem 0;
		line-height: 1.6;
	}
	
	:global(.tiptap ul) {
		margin: 0.5rem 0;
		padding-left: 1.5rem;
		list-style-type: disc;
	}
	
	:global(.tiptap ol) {
		margin: 0.5rem 0;
		padding-left: 1.5rem;
		list-style-type: decimal;
	}
	
	:global(.tiptap li) {
		margin: 0.25rem 0;
	}
	
	:global(.tiptap strong) {
		font-weight: bold;
	}
	
	:global(.tiptap em) {
		font-style: italic;
	}
	
	/* Placeholder styling */
	:global(.tiptap p.is-editor-empty:first-child::before) {
		color: #adb5bd;
		content: attr(data-placeholder);
		float: left;
		height: 0;
		pointer-events: none;
	}
</style>