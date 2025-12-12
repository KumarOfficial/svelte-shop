<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button, Card, Input, Badge } from '$lib/components/ui';
	import { Package, Plus, Loader2 } from 'lucide-svelte';

	let { data, form } = $props();
	let showForm = $state(false);
	let selectedPlatformId = $state(data.platforms?.[0]?.id ?? '');
	let selectedBrandId = $state('');
	
	// Form fields for auto-fetch
	let productUrl = $state('');
	let productTitle = $state('');
	let productPrice = $state('');
	let productCurrency = $state('USD');
	let productImage = $state('');
	let productCategory = $state('');
	let productDescription = $state('');
	let isFetching = $state(false);

	async function fetchProductDetails() {
		if (!productUrl) return;
		isFetching = true;
		try {
			const res = await fetch('/api/fetch-product', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ url: productUrl })
			});
			const data = await res.json();
			if (data.title) productTitle = data.title;
			if (data.image) productImage = data.image;
			if (data.description) productDescription = data.description;
			if (data.price) productPrice = data.price.toString();
			if (data.currency) productCurrency = data.currency;
		} catch (e) {
			console.error('Failed to fetch:', e);
		}
		isFetching = false;
	}
</script>

<svelte:head>
	<title>Products - Dashboard</title>
</svelte:head>

<div class="p-6">
	<div class="mb-8 flex items-center justify-between">
		<div>
			<h1 class="text-3xl font-bold">Products</h1>
			<p class="text-muted-foreground">Manage your product catalog</p>
		</div>
		<Button onclick={() => showForm = !showForm}>
			{showForm ? 'Cancel' : 'Add Product'}
		</Button>
	</div>

	{#if form?.error}
		<div class="mb-6 rounded-lg border border-destructive bg-destructive/10 p-4 text-destructive">
			{form.error}
		</div>
	{/if}

	{#if form?.success}
		<div class="mb-6 rounded-lg border border-green-500 bg-green-500/10 p-4 text-green-700 dark:text-green-400">
			Product added successfully!
		</div>
	{/if}

	{#if showForm}
		<Card class="mb-8 p-6">
			<h2 class="mb-4 text-xl font-semibold">Add New Product</h2>
			
			{#if data.platforms.length === 0}
				<div class="text-center py-8">
					<Package class="mx-auto mb-4 size-12 text-muted-foreground" />
					<p class="text-muted-foreground mb-4">Add a platform first to create products</p>
					<Button href="/dashboard/affiliates">
						<Plus class="mr-2 size-4" /> Add Platform
					</Button>
				</div>
			{:else}
				<form method="POST" action="?/create" use:enhance class="space-y-4">
					<!-- Platform Radio Selector -->
					<div>
						<div class="mb-2 flex items-center justify-between">
							<label class="text-sm font-medium">Select Platform *</label>
							<Button href="/dashboard/affiliates" variant="ghost" size="sm">
								<Plus class="mr-1 size-3" /> Add More
							</Button>
						</div>
						<div class="flex flex-wrap gap-2">
							{#each data.platforms as platform}
								<label
									class="flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 transition-colors {selectedPlatformId === platform.id ? 'border-primary bg-primary/10' : 'hover:bg-muted'}"
								>
									<input
										type="radio"
										name="referenceStoreId"
										value={platform.id}
										bind:group={selectedPlatformId}
										class="sr-only"
									/>
									{#if platform.logoUrl}
										<img src={platform.logoUrl} alt={platform.name} class="size-5 rounded object-contain bg-white" />
									{:else}
										<div class="flex size-5 items-center justify-center rounded text-[10px] font-bold text-white" style="background-color: {platform.themeColor}">
											{platform.name.charAt(0)}
										</div>
									{/if}
									<span class="text-sm font-medium">{platform.name}</span>
								</label>
							{/each}
						</div>
					</div>

					<!-- Brand Radio Selector -->
					<div>
						<div class="mb-2 flex items-center justify-between">
							<label class="text-sm font-medium">Select Brand (optional)</label>
							<Button href="/dashboard/brands" variant="ghost" size="sm">
								<Plus class="mr-1 size-3" /> Add More
							</Button>
						</div>
						{#if data.brands.length === 0}
							<p class="text-sm text-muted-foreground">No brands added. <a href="/dashboard/brands" class="underline">Add brands</a></p>
						{:else}
							<div class="flex flex-wrap gap-2">
								<label
									class="flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 transition-colors {selectedBrandId === '' ? 'border-primary bg-primary/10' : 'hover:bg-muted'}"
								>
									<input type="radio" name="brandStoreId" value="" bind:group={selectedBrandId} class="sr-only" />
									<span class="text-sm font-medium">None</span>
								</label>
								{#each data.brands as brand}
									<label
										class="flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 transition-colors {selectedBrandId === brand.id ? 'border-primary bg-primary/10' : 'hover:bg-muted'}"
									>
										<input type="radio" name="brandStoreId" value={brand.id} bind:group={selectedBrandId} class="sr-only" />
										{#if brand.logoUrl}
											<img src={brand.logoUrl} alt={brand.name} class="size-5 rounded object-contain bg-white" />
										{:else}
											<div class="flex size-5 items-center justify-center rounded text-[10px] font-bold text-white" style="background-color: {brand.themeColor}">{brand.name.charAt(0)}</div>
										{/if}
										<span class="text-sm font-medium">{brand.name}</span>
									</label>
								{/each}
							</div>
						{/if}
					</div>

				<!-- Product URL with Auto-fetch -->
				<div>
					<label for="originalUrl" class="mb-2 block text-sm font-medium">Product URL *</label>
					<div class="flex gap-2">
						<Input 
							id="originalUrl" 
							name="originalUrl" 
							type="url" 
							placeholder="https://amazon.com/dp/..." 
							bind:value={productUrl}
							required 
						/>
						<Button type="button" variant="outline" onclick={fetchProductDetails} disabled={isFetching || !productUrl}>
							{#if isFetching}
								<Loader2 class="size-4 animate-spin" />
							{:else}
								Fetch
							{/if}
						</Button>
					</div>
					<p class="mt-1 text-xs text-muted-foreground">Paste URL and click Fetch to auto-fill details</p>
				</div>

				<div>
					<label for="title" class="mb-2 block text-sm font-medium">Product Title *</label>
					<Input id="title" name="title" placeholder="Amazing Product Name" bind:value={productTitle} required />
				</div>

				<div class="grid gap-4 md:grid-cols-2">
					<div>
						<label for="price" class="mb-2 block text-sm font-medium">Price *</label>
						<Input id="price" name="price" type="number" placeholder="29.99" bind:value={productPrice} required />
					</div>
					<div>
						<label for="currency" class="mb-2 block text-sm font-medium">Currency</label>
						<select
							id="currency"
							name="currency"
							bind:value={productCurrency}
							class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
						>
							<option value="USD">USD</option>
							<option value="EUR">EUR</option>
							<option value="GBP">GBP</option>
							<option value="INR">INR</option>
						</select>
					</div>
				</div>

				<div>
					<label for="imageUrl" class="mb-2 block text-sm font-medium">Image URL</label>
					<Input id="imageUrl" name="imageUrl" type="url" placeholder="https://..." bind:value={productImage} />
				</div>

				<div class="grid gap-4 md:grid-cols-2">
					<div>
						<label for="category" class="mb-2 block text-sm font-medium">Category</label>
						<Input id="category" name="category" placeholder="Electronics, Fashion..." bind:value={productCategory} />
					</div>
					<div>
						<label for="subCategory" class="mb-2 block text-sm font-medium">Sub-Category</label>
						<Input id="subCategory" name="subCategory" placeholder="Smartphones, Shoes..." />
					</div>
				</div>

				<div>
					<label for="gender" class="mb-2 block text-sm font-medium">Gender (optional)</label>
					<select
						id="gender"
						name="gender"
						class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
					>
						<option value="">-- Select --</option>
						<option value="men">Men</option>
						<option value="women">Women</option>
						<option value="boy">Boy</option>
						<option value="girl">Girl</option>
						<option value="kid">Kid</option>
						<option value="unisex">Unisex</option>
					</select>
				</div>

				<div>
					<label for="description" class="mb-2 block text-sm font-medium">Description</label>
					<textarea
						id="description"
						name="description"
						rows="3"
						placeholder="Product description..."
						bind:value={productDescription}
						class="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
					></textarea>
				</div>

					<Button type="submit">Add Product</Button>
				</form>
			{/if}
		</Card>
	{/if}

	<!-- Products List -->
	{#if data.products.length === 0}
		<Card class="p-12 text-center">
			<Package class="mx-auto mb-4 size-12 text-muted-foreground" />
			<h3 class="text-lg font-semibold">No products yet</h3>
			<p class="text-muted-foreground">Add your first product</p>
		</Card>
	{:else}
		<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
			{#each data.products as product}
				<Card class="overflow-hidden">
					{#if product.imageUrls?.[0]}
						<img src={product.imageUrls[0]} alt={product.title} class="aspect-video w-full object-cover" />
					{:else}
						<div class="flex aspect-video items-center justify-center bg-muted">
							<Package class="size-12 text-muted-foreground" />
						</div>
					{/if}
					<div class="p-4">
						<Badge variant="secondary" class="mb-2 text-xs">{product.platform}</Badge>
						<h3 class="font-semibold line-clamp-2">{product.title}</h3>
						<p class="mt-1 text-lg font-bold">{product.currency} {product.currentPrice.toFixed(2)}</p>
						<div class="mt-3 flex gap-2">
							<a href={product.originalUrl} target="_blank" class="inline-flex h-8 items-center justify-center rounded-md border border-input bg-background px-3 text-sm hover:bg-accent">View</a>
							<form method="POST" action="?/delete" use:enhance>
								<input type="hidden" name="productId" value={product.id} />
								<Button type="submit" variant="destructive" size="sm">Delete</Button>
							</form>
						</div>
					</div>
				</Card>
			{/each}
		</div>
	{/if}
</div>
