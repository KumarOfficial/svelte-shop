<script lang="ts">
	import { cardVariants } from '$lib/design-system';
	import { cn } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';

	type Props = HTMLAttributes<HTMLDivElement> & { class?: string };

	let { class: className, children, ...rest }: Props = $props();
</script>

<div class={cn(cardVariants(), className)} {...rest}>
	{@render children?.()}
</div>
