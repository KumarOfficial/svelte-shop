<script lang="ts">
	import { inputVariants } from '$lib/design-system';
	import { cn } from '$lib/utils';

	type Props = {
		class?: string;
		type?: string;
		value?: string;
		placeholder?: string;
		id?: string;
		name?: string;
		required?: boolean;
		disabled?: boolean;
		oninput?: (e: Event & { currentTarget: HTMLInputElement }) => void;
	};

	let {
		class: className,
		type = 'text',
		value = $bindable(''),
		...rest
	}: Props = $props();
</script>

<input {type} bind:value class={cn(inputVariants(), className)} {...rest} />
