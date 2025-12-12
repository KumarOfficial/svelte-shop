<script lang="ts">
	import { page } from '$app/stores';
	import { Button } from '$lib/components/ui';
</script>

<svelte:head>
	<title>Error {$page.status}</title>
</svelte:head>

<div class="flex min-h-[60vh] flex-col items-center justify-center p-6 text-center">
	<h1 class="mb-2 text-6xl font-bold text-destructive">{$page.status}</h1>
	<p class="mb-6 text-xl text-muted-foreground">{$page.error?.message || 'Something went wrong'}</p>
	<div class="flex gap-3">
		<Button href="/">Go Home</Button>
		<Button variant="outline" onclick={() => history.back()}>Go Back</Button>
	</div>
</div>
