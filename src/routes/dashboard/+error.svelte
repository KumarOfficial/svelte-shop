<script lang="ts">
	import { page } from '$app/stores';
	import { Button, Card } from '$lib/components/ui';
	import { AlertTriangle } from 'lucide-svelte';
</script>

<div class="flex min-h-[60vh] items-center justify-center p-6">
	<Card class="max-w-md p-8 text-center">
		<AlertTriangle class="mx-auto mb-4 size-12 text-destructive" />
		<h1 class="mb-2 text-2xl font-bold">Error {$page.status}</h1>
		<p class="mb-6 text-muted-foreground">{$page.error?.message || 'Something went wrong'}</p>
		<div class="flex justify-center gap-3">
			<Button href="/dashboard">Dashboard</Button>
			<Button variant="outline" onclick={() => location.reload()}>Retry</Button>
		</div>
	</Card>
</div>
