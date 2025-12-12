<script lang="ts">
	import { Button, Card } from '$lib/components/ui';
	import { Package, Eye, ShoppingCart, TrendingUp, ExternalLink } from 'lucide-svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>{data.currentStore?.name ?? 'Dashboard'} - Store Platform</title>
</svelte:head>

<div class="p-6">
	{#if !data.currentStore}
		<Card class="p-12 text-center">
			<h2 class="text-2xl font-bold">Welcome to StorePlatform</h2>
			<p class="mt-2 text-muted-foreground">Create your first store to get started</p>
			<Button href="/dashboard/stores" class="mt-6">Create Store</Button>
		</Card>
	{:else}
		<div class="mb-8 flex items-center justify-between">
			<div>
				<h1 class="text-3xl font-bold">{data.currentStore.name}</h1>
				<p class="text-muted-foreground">{data.currentStore.operatingMode} store</p>
			</div>
			<Button href="/store/{data.currentStore.slug}" variant="outline">
				<ExternalLink class="mr-2 size-4" /> View Store
			</Button>
		</div>

		<!-- Stats Grid -->
		<div class="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
			<Card class="p-6">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm text-muted-foreground">Products</p>
						<p class="text-3xl font-bold">{data.stats?.products ?? 0}</p>
					</div>
					<div class="rounded-full bg-blue-500/10 p-3">
						<Package class="size-6 text-blue-500" />
					</div>
				</div>
			</Card>
			<Card class="p-6">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm text-muted-foreground">Views</p>
						<p class="text-3xl font-bold">{data.stats?.views ?? 0}</p>
					</div>
					<div class="rounded-full bg-green-500/10 p-3">
						<Eye class="size-6 text-green-500" />
					</div>
				</div>
			</Card>
			<Card class="p-6">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm text-muted-foreground">Clicks</p>
						<p class="text-3xl font-bold">{data.stats?.clicks ?? 0}</p>
					</div>
					<div class="rounded-full bg-orange-500/10 p-3">
						<TrendingUp class="size-6 text-orange-500" />
					</div>
				</div>
			</Card>
		</div>

		<!-- Quick Actions -->
		<div class="grid gap-6 lg:grid-cols-2">
			<Card class="p-6">
				<h3 class="mb-4 text-lg font-semibold">Quick Actions</h3>
				<div class="grid gap-3 sm:grid-cols-2">
					<Button href="/dashboard/products" variant="outline" class="justify-start">
						<Package class="mr-2 size-4" /> Add Product
					</Button>
					<Button href="/dashboard/orders" variant="outline" class="justify-start">
						<ShoppingCart class="mr-2 size-4" /> View Orders
					</Button>
					<Button href="/dashboard/analytics" variant="outline" class="justify-start">
						<TrendingUp class="mr-2 size-4" /> Analytics
					</Button>
					<Button href="/dashboard/settings" variant="outline" class="justify-start">
						<ExternalLink class="mr-2 size-4" /> Store Settings
					</Button>
				</div>
			</Card>

			<Card class="p-6">
				<h3 class="mb-4 text-lg font-semibold">Store Link</h3>
				<div class="flex items-center gap-2 rounded-lg bg-muted p-3">
					<code class="flex-1 text-sm">/store/{data.currentStore.slug}</code>
					<Button variant="ghost" size="sm">Copy</Button>
				</div>
				<p class="mt-2 text-sm text-muted-foreground">Share this link with your customers</p>
			</Card>
		</div>
	{/if}
</div>
