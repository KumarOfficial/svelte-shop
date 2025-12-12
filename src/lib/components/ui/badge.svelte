<script lang="ts">
	import { badgeVariants, type BadgeVariants } from '$lib/design-system';
	import { cn } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';

	type Props = HTMLAttributes<HTMLDivElement> & BadgeVariants & { class?: string };

	let { variant = 'default', class: className, children, ...rest }: Props = $props();
</script>

<div class={cn(badgeVariants({ variant }), className)} {...rest}>
	{@render children?.()}
</div>
