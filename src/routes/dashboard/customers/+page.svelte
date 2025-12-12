<script lang="ts">
	import { Card } from '$lib/components/ui';
	import { Users } from 'lucide-svelte';
</script>

<svelte:head>
	<title>Customers - Dashboard</title>
</svelte:head>

<div class="p-6">
	<div class="mb-8">
		<h1 class="text-3xl font-bold">Customers</h1>
		<p class="text-muted-foreground">View and manage your customers</p>
	</div>

	<Card class="p-12 text-center">
		<Users class="mx-auto mb-4 size-12 text-muted-foreground" />
		<h3 class="text-lg font-semibold">No customers yet</h3>
		<p class="text-muted-foreground">Customer data will appear here after your first sale</p>
	</Card>
</div>
