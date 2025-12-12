<script lang="ts">
	import { Card, Badge, Button } from '$lib/components/ui';
	import { ShoppingCart } from 'lucide-svelte';

	let { data } = $props();

	const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
		pending: 'secondary',
		processing: 'default',
		shipped: 'default',
		delivered: 'default',
		cancelled: 'destructive',
		refunded: 'destructive'
	};
</script>

<svelte:head>
	<title>Orders - {data.currentStore?.name ?? 'Dashboard'}</title>
</svelte:head>

<div class="p-6">
	{#if !data.currentStore}
		<Card class="p-12 text-center">
			<ShoppingCart class="mx-auto mb-4 size-12 text-muted-foreground" />
			<h3 class="text-lg font-semibold">No store selected</h3>
			<p class="text-muted-foreground">Create a store first</p>
			<Button href="/dashboard/stores" class="mt-4">Create Store</Button>
		</Card>
	{:else}
		<div class="mb-8">
			<h1 class="text-3xl font-bold">Orders</h1>
			<p class="text-muted-foreground">Manage orders for {data.currentStore.name}</p>
		</div>

		{#if data.orders.length === 0}
			<Card class="p-12 text-center">
				<ShoppingCart class="mx-auto mb-4 size-12 text-muted-foreground" />
				<h3 class="text-lg font-semibold">No orders yet</h3>
				<p class="text-muted-foreground">Orders will appear here when customers make purchases</p>
			</Card>
		{:else}
			<Card>
				<div class="overflow-x-auto">
					<table class="w-full">
						<thead class="border-b bg-muted/50">
							<tr>
								<th class="px-4 py-3 text-left text-sm font-medium">Order ID</th>
								<th class="px-4 py-3 text-left text-sm font-medium">Customer</th>
								<th class="px-4 py-3 text-left text-sm font-medium">Amount</th>
								<th class="px-4 py-3 text-left text-sm font-medium">Status</th>
								<th class="px-4 py-3 text-left text-sm font-medium">Date</th>
							</tr>
						</thead>
						<tbody>
							{#each data.orders as order}
								<tr class="border-b">
									<td class="px-4 py-3 text-sm font-mono">{order.id.slice(0, 8)}...</td>
									<td class="px-4 py-3 text-sm">{order.customerEmail}</td>
									<td class="px-4 py-3 text-sm font-medium">
										{order.currency} {order.totalAmount.toFixed(2)}
									</td>
									<td class="px-4 py-3">
										<Badge variant={statusColors[order.status ?? 'pending']}>
											{order.status}
										</Badge>
									</td>
									<td class="px-4 py-3 text-sm text-muted-foreground">
										{new Date(order.createdAt).toLocaleDateString()}
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</Card>
		{/if}
	{/if}
</div>
