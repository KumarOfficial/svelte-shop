<script lang="ts">
	import { buttonVariants, type ButtonVariants } from '$lib/design-system';
	import { cn } from '$lib/utils';
	import type { Snippet } from 'svelte';

	type Props = ButtonVariants & {
		class?: string;
		href?: string;
		disabled?: boolean;
		type?: 'button' | 'submit' | 'reset';
		onclick?: (e: MouseEvent) => void;
		children?: Snippet;
	};

	let {
		variant = 'default',
		size = 'default',
		class: className,
		href,
		disabled = false,
		type = 'button',
		onclick,
		children
	}: Props = $props();
</script>

{#if href}
	<a
		{href}
		class={cn(buttonVariants({ variant, size }), className)}
		class:pointer-events-none={disabled}
		class:opacity-50={disabled}
	>
		{@render children?.()}
	</a>
{:else}
	<button
		{type}
		{disabled}
		{onclick}
		class={cn(buttonVariants({ variant, size }), className)}
	>
		{@render children?.()}
	</button>
{/if}
