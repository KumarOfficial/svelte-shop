<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button, Card, Input } from '$lib/components/ui';
	import { Plus, Search, Globe, Trash2, Check } from 'lucide-svelte';

	const PAGE_SIZE = 12;

	let { data, form } = $props();
	let searchQuery = $state('');
	let showAddCustom = $state(false);
	let selectedCountries = $state<string[]>([]);
	let isWorldwide = $state(true);
	let visibleCount = $state(PAGE_SIZE);

	function getAffiliateId(platformId: string): string {
		const found = data.myAffiliateIds.find((a: { storeId: string; affiliateId: string }) => a.storeId === platformId);
		return found?.affiliateId || '';
	}

	function hasAffiliateId(platformId: string): boolean {
		return data.myAffiliateIds.some((a: { storeId: string; affiliateId: string }) => a.storeId === platformId);
	}

	const filteredPlatforms = $derived(
		data.featuredPlatforms.filter((p: { name: string }) => 
			p.name.toLowerCase().includes(searchQuery.toLowerCase())
		)
	);

	const configuredPlatforms = $derived(
		data.featuredPlatforms.filter((p: { id: string }) => hasAffiliateId(p.id))
	);

	const availablePlatforms = $derived(
		filteredPlatforms.filter((p: { id: string }) => !hasAffiliateId(p.id))
	);

	const visiblePlatforms = $derived(availablePlatforms.slice(0, visibleCount));
	const hasMore = $derived(availablePlatforms.length > visibleCount);

	function loadMore() {
		visibleCount += PAGE_SIZE;
	}

	function toggleCountry(country: string) {
		selectedCountries = selectedCountries.includes(country)
			? selectedCountries.filter(c => c !== country)
			: [...selectedCountries, country];
	}

	$effect(() => {
		if (searchQuery) visibleCount = PAGE_SIZE;
	});
</script>

<svelte:head>
	<title>Affiliate Platforms - Dashboard</title>
</svelte:head>

<div class="p-6">
	<div class="mb-8 flex items-center justify-between">
		<div>
			<h1 class="text-3xl font-bold">Affiliate Platforms</h1>
			<p class="text-muted-foreground">Manage affiliate IDs for {data.currentStore?.name || 'your store'}</p>
		</div>
		<Button onclick={() => showAddCustom = !showAddCustom}>
			<Plus class="mr-2 size-4" />
			{showAddCustom ? 'Cancel' : 'Add Custom'}
		</Button>
	</div>

	{#if !data.currentStore}
		<Card class="p-8 text-center">
			<p class="text-muted-foreground mb-4">Please select or create a store first to manage affiliate IDs.</p>
			<Button href="/dashboard/stores">Create Store</Button>
		</Card>
	{:else}
		{#if form?.error}
			<div class="mb-6 rounded-lg border border-destructive bg-destructive/10 p-4 text-destructive">
				{form.error}
			</div>
		{/if}

		{#if form?.success}
			<div class="mb-6 rounded-lg border border-green-500 bg-green-500/10 p-4 text-green-700 dark:text-green-400">
				Saved successfully!
			</div>
		{/if}

		<!-- Custom Platform Form -->
		{#if showAddCustom}
			<Card class="mb-8 p-6">
				<h2 class="mb-4 text-xl font-semibold">Add Custom Platform</h2>
				<form method="POST" action="?/addCustomPlatform" use:enhance class="space-y-4">
					<div class="grid gap-4 md:grid-cols-2">
						<div>
							<label for="name" class="mb-2 block text-sm font-medium">Platform Name *</label>
							<Input id="name" name="name" placeholder="Store Name" required />
						</div>
						<div>
							<label for="storeUrl" class="mb-2 block text-sm font-medium">Store URL *</label>
							<Input id="storeUrl" name="storeUrl" type="url" placeholder="https://store.example.com" required />
						</div>
					</div>

					<div>
						<label for="affiliateId" class="mb-2 block text-sm font-medium">Your Affiliate ID (optional)</label>
						<Input id="affiliateId" name="affiliateId" placeholder="your-affiliate-tag" />
					</div>

					<div class="flex items-center gap-4">
						<label class="flex items-center gap-2 cursor-pointer">
							<input
								type="checkbox"
								name="isWorldwide"
								checked={isWorldwide}
								onchange={(e) => isWorldwide = e.currentTarget.checked}
								class="size-4 rounded border-input"
							/>
							<span class="text-sm font-medium">Ships Worldwide</span>
							<Globe class="size-4 text-muted-foreground" />
						</label>
					</div>

					{#if !isWorldwide}
						<div>
							<label class="mb-2 block text-sm font-medium">Shipping Countries</label>
							<div class="flex flex-wrap gap-2 rounded-lg border p-3 max-h-40 overflow-y-auto">
								{#each data.countries as country}
									<button
										type="button"
										onclick={() => toggleCountry(country)}
										class="rounded-full px-3 py-1 text-xs transition-colors {selectedCountries.includes(country) ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'}"
									>
										{country}
									</button>
								{/each}
							</div>
							{#each selectedCountries as country}
								<input type="hidden" name="shippingCountries" value={country} />
							{/each}
						</div>
					{/if}

					<Button type="submit">Add Platform</Button>
				</form>
			</Card>
		{/if}

		<!-- Your Configured Platforms -->
		{#if configuredPlatforms.length > 0}
			<div class="mb-8">
				<h2 class="mb-4 text-lg font-semibold">Your Platforms ({configuredPlatforms.length})</h2>
				<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
					{#each configuredPlatforms as platform}
						<Card class="p-4">
							<div class="flex items-start gap-3 mb-3">
								{#if platform.logoUrl}
									<img src={platform.logoUrl} alt={platform.name} class="size-10 rounded-lg object-contain bg-white p-1" />
								{:else}
									<div class="flex size-10 items-center justify-center rounded-lg text-white font-bold" style="background-color: {platform.themeColor}">
										{platform.name.charAt(0)}
									</div>
								{/if}
								<div class="flex-1 min-w-0">
									<div class="flex items-center gap-2">
										<h3 class="font-semibold truncate">{platform.name}</h3>
										<Check class="size-4 text-green-500" />
									</div>
									{#if platform.isWorldwide}
										<div class="flex items-center gap-1 text-xs text-muted-foreground">
											<Globe class="size-3" /> Worldwide
										</div>
									{/if}
								</div>
							</div>

							<form method="POST" action="?/updateAffiliateId" use:enhance>
								<input type="hidden" name="platformStoreId" value={platform.id} />
								<div class="flex gap-2">
									<Input
										name="affiliateId"
										value={getAffiliateId(platform.id)}
										placeholder="Affiliate ID"
										class="h-8 text-sm"
									/>
									<Button type="submit" size="sm" variant="outline">Save</Button>
								</div>
							</form>

							<div class="mt-3 flex justify-end">
								<form method="POST" action="?/removeAffiliateId" use:enhance>
									<input type="hidden" name="platformStoreId" value={platform.id} />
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

		<!-- Add Platforms -->
		<div>
			<h2 class="mb-4 text-lg font-semibold">Add Platforms</h2>
			
			<div class="mb-4 relative">
				<Search class="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
				<Input
					bind:value={searchQuery}
					placeholder="Search platforms..."
					class="pl-10"
				/>
			</div>

			{#if availablePlatforms.length === 0}
				<Card class="p-8 text-center">
					{#if searchQuery}
						<p class="text-muted-foreground">No platforms found matching "{searchQuery}"</p>
						<Button variant="link" onclick={() => showAddCustom = true}>Add as custom platform</Button>
					{:else}
						<p class="text-muted-foreground">All platforms configured!</p>
					{/if}
				</Card>
			{:else}
				<div class="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
					{#each visiblePlatforms as platform (platform.id)}
						<Card class="p-4">
							<form method="POST" action="?/addAffiliateId" use:enhance class="space-y-3">
								<input type="hidden" name="platformStoreId" value={platform.id} />
								<div class="flex items-center gap-3">
									{#if platform.logoUrl}
										<img src={platform.logoUrl} alt={platform.name} class="size-8 rounded object-contain bg-white p-1" />
									{:else}
										<div class="flex size-8 items-center justify-center rounded text-white font-bold text-sm" style="background-color: {platform.themeColor}">{platform.name.charAt(0)}</div>
									{/if}
									<span class="font-medium">{platform.name}</span>
								</div>
								<Input name="affiliateId" placeholder="Your Affiliate ID" class="h-8 text-sm" required />
								<Button type="submit" size="sm" class="w-full"><Plus class="mr-2 size-4" /> Add</Button>
							</form>
						</Card>
					{/each}
				</div>
				{#if hasMore}
					<div class="mt-6 text-center">
						<Button variant="outline" onclick={loadMore}>
							Load More ({availablePlatforms.length - visibleCount} remaining)
						</Button>
					</div>
				{/if}
			{/if}
		</div>
	{/if}
</div>
