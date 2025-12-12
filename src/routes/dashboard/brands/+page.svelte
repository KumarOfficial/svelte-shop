<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button, Card, Input } from '$lib/components/ui';
	import { Plus, Search, Trash2, Check, Tag } from 'lucide-svelte';

	const PAGE_SIZE = 12;

	let { data, form } = $props();
	let searchQuery = $state('');
	let showAddCustom = $state(false);
	let visibleCount = $state(PAGE_SIZE);

	function hasBrand(brandId: string): boolean {
		return data.myBrandStores.includes(brandId);
	}

	const filteredBrands = $derived(
		data.featuredBrands.filter((b: { name: string }) => 
			b.name.toLowerCase().includes(searchQuery.toLowerCase())
		)
	);

	const myBrands = $derived(
		data.featuredBrands.filter((b: { id: string }) => hasBrand(b.id))
	);

	const availableBrands = $derived(
		filteredBrands.filter((b: { id: string }) => !hasBrand(b.id))
	);

	const visibleBrands = $derived(availableBrands.slice(0, visibleCount));
	const hasMore = $derived(availableBrands.length > visibleCount);

	function loadMore() {
		visibleCount += PAGE_SIZE;
	}

	$effect(() => {
		if (searchQuery) visibleCount = PAGE_SIZE;
	});
</script>

<svelte:head>
	<title>Brands - Dashboard</title>
</svelte:head>

<div class="p-6">
	<div class="mb-8 flex items-center justify-between">
		<div>
			<h1 class="text-3xl font-bold">Brands</h1>
			<p class="text-muted-foreground">Manage brands for {data.currentStore?.name || 'your store'}</p>
		</div>
		<Button onclick={() => showAddCustom = !showAddCustom}>
			<Plus class="mr-2 size-4" />
			{showAddCustom ? 'Cancel' : 'Add Brand'}
		</Button>
	</div>

	{#if !data.currentStore}
		<Card class="p-8 text-center">
			<Tag class="mx-auto mb-4 size-12 text-muted-foreground" />
			<p class="text-muted-foreground mb-4">Select or create a store first.</p>
			<Button href="/dashboard/stores">Create Store</Button>
		</Card>
	{:else}
		{#if form?.error}
			<div class="mb-6 rounded-lg border border-destructive bg-destructive/10 p-4 text-destructive">{form.error}</div>
		{/if}

		{#if form?.success}
			<div class="mb-6 rounded-lg border border-green-500 bg-green-500/10 p-4 text-green-700 dark:text-green-400">Saved!</div>
		{/if}

		{#if showAddCustom}
			<Card class="mb-8 p-6">
				<h2 class="mb-4 text-xl font-semibold">Add Custom Brand</h2>
				<form method="POST" action="?/addCustomBrand" use:enhance class="space-y-4">
					<div class="grid gap-4 md:grid-cols-2">
						<div>
							<label for="name" class="mb-2 block text-sm font-medium">Brand Name *</label>
							<Input id="name" name="name" placeholder="Brand Name" required />
						</div>
						<div>
							<label for="storeUrl" class="mb-2 block text-sm font-medium">Brand Website *</label>
							<Input id="storeUrl" name="storeUrl" type="url" placeholder="https://brand.com" required />
						</div>
					</div>
					<Button type="submit">Add Brand</Button>
				</form>
			</Card>
		{/if}

		{#if myBrands.length > 0}
			<div class="mb-8">
				<h2 class="mb-4 text-lg font-semibold">Your Brands ({myBrands.length})</h2>
				<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
					{#each myBrands as brand}
						<Card class="p-4">
							<div class="flex items-center gap-3">
								{#if brand.logoUrl}
									<img src={brand.logoUrl} alt={brand.name} class="size-10 rounded-lg object-contain bg-white p-1" />
								{:else}
									<div class="flex size-10 items-center justify-center rounded-lg text-white font-bold" style="background-color: {brand.themeColor}">{brand.name.charAt(0)}</div>
								{/if}
								<div class="flex-1 min-w-0">
									<div class="flex items-center gap-2">
										<h3 class="font-semibold truncate">{brand.name}</h3>
										<Check class="size-4 text-green-500 shrink-0" />
									</div>
								</div>
								<form method="POST" action="?/removeBrand" use:enhance>
									<input type="hidden" name="brandStoreId" value={brand.id} />
									<Button type="submit" size="sm" variant="ghost" class="text-destructive hover:text-destructive">
										<Trash2 class="size-4" />
									</Button>
								</form>
							</div>
						</Card>
					{/each}
				</div>
			</div>
		{/if}

		<div>
			<h2 class="mb-4 text-lg font-semibold">Add Brands</h2>
			<div class="mb-4 relative">
				<Search class="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
				<Input bind:value={searchQuery} placeholder="Search brands..." class="pl-10" />
			</div>

			{#if availableBrands.length === 0}
				<Card class="p-8 text-center">
					{#if searchQuery}
						<p class="text-muted-foreground">No brands found. <Button variant="link" onclick={() => showAddCustom = true}>Add custom</Button></p>
					{:else}
						<p class="text-muted-foreground">All brands configured!</p>
					{/if}
				</Card>
			{:else}
				<div class="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
					{#each visibleBrands as brand (brand.id)}
						<Card class="p-4">
							<form method="POST" action="?/addBrand" use:enhance>
								<input type="hidden" name="brandStoreId" value={brand.id} />
								<div class="flex items-center gap-3 mb-3">
									{#if brand.logoUrl}
										<img src={brand.logoUrl} alt={brand.name} class="size-8 rounded object-contain bg-white p-1" />
									{:else}
										<div class="flex size-8 items-center justify-center rounded text-white font-bold text-sm" style="background-color: {brand.themeColor}">{brand.name.charAt(0)}</div>
									{/if}
									<span class="font-medium truncate">{brand.name}</span>
								</div>
								<Button type="submit" size="sm" class="w-full"><Plus class="mr-2 size-4" /> Add</Button>
							</form>
						</Card>
					{/each}
				</div>
				{#if hasMore}
					<div class="mt-6 text-center">
						<Button variant="outline" onclick={loadMore}>
							Load More ({availableBrands.length - visibleCount} remaining)
						</Button>
					</div>
				{/if}
			{/if}
		</div>
	{/if}
</div>
