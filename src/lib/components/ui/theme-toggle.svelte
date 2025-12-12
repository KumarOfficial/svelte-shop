<script lang="ts">
	import { toggleMode, mode } from 'mode-watcher';
	import { Moon, Sun } from 'lucide-svelte';
	import { Button } from '$lib/components/ui';

	let { class: className = '' }: { class?: string } = $props();
</script>

<Button variant="ghost" size="icon" onclick={toggleMode} class={className}>
	{#if mode.current === 'dark'}
		<Sun class="size-5" />
		<span class="sr-only">Switch to light mode</span>
	{:else}
		<Moon class="size-5" />
		<span class="sr-only">Switch to dark mode</span>
	{/if}
</Button>
