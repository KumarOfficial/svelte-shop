<script lang="ts">
	import { Card } from '$lib/components/ui';
	import { TrendingUp, Eye, MousePointer, DollarSign } from 'lucide-svelte';
</script>

<svelte:head>
	<title>Analytics - Dashboard</title>
</svelte:head>

<div class="p-6">
	<div class="mb-8">
		<h1 class="text-3xl font-bold">Analytics</h1>
		<p class="text-muted-foreground">Track your store performance</p>
	</div>

	<div class="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
		<Card class="p-6">
			<div class="flex items-center gap-4">
				<div class="rounded-full bg-blue-500/10 p-3">
					<Eye class="size-6 text-blue-500" />
				</div>
				<div>
					<p class="text-sm text-muted-foreground">Page Views</p>
					<p class="text-2xl font-bold">0</p>
					<p class="text-xs text-muted-foreground">Last 30 days</p>
				</div>
			</div>
		</Card>
		<Card class="p-6">
			<div class="flex items-center gap-4">
				<div class="rounded-full bg-green-500/10 p-3">
					<MousePointer class="size-6 text-green-500" />
				</div>
				<div>
					<p class="text-sm text-muted-foreground">CTA Clicks</p>
					<p class="text-2xl font-bold">0</p>
					<p class="text-xs text-muted-foreground">Last 30 days</p>
				</div>
			</div>
		</Card>
		<Card class="p-6">
			<div class="flex items-center gap-4">
				<div class="rounded-full bg-orange-500/10 p-3">
					<TrendingUp class="size-6 text-orange-500" />
				</div>
				<div>
					<p class="text-sm text-muted-foreground">Conversion Rate</p>
					<p class="text-2xl font-bold">0%</p>
					<p class="text-xs text-muted-foreground">Clicks / Views</p>
				</div>
			</div>
		</Card>
		<Card class="p-6">
			<div class="flex items-center gap-4">
				<div class="rounded-full bg-purple-500/10 p-3">
					<DollarSign class="size-6 text-purple-500" />
				</div>
				<div>
					<p class="text-sm text-muted-foreground">Est. Revenue</p>
					<p class="text-2xl font-bold">$0</p>
					<p class="text-xs text-muted-foreground">Last 30 days</p>
				</div>
			</div>
		</Card>
	</div>

	<div class="grid gap-6 lg:grid-cols-2">
		<Card class="p-6">
			<h3 class="mb-4 text-lg font-semibold">Traffic Overview</h3>
			<div class="flex h-64 items-center justify-center text-muted-foreground">
				<p>Chart coming soon</p>
			</div>
		</Card>
		<Card class="p-6">
			<h3 class="mb-4 text-lg font-semibold">Top Products</h3>
			<div class="flex h-64 items-center justify-center text-muted-foreground">
				<p>No data yet</p>
			</div>
		</Card>
	</div>
</div>
