<script lang="ts">
	import { Button, Card, Badge } from '$lib/components/ui';

	let { data } = $props();
</script>

<svelte:head>
	<title>{data.store.title || data.store.name}</title>
	{#if data.store.excerpt}
		<meta name="description" content={data.store.excerpt} />
	{/if}
</svelte:head>

<div class="min-h-screen">
	<!-- Store Header -->
	<header class="border-b bg-card">
		{#if data.store.bannerUrl}
			<div class="h-48 bg-cover bg-center" style="background-image: url({data.store.bannerUrl})"></div>
		{/if}
		<div class="container mx-auto px-6 py-8">
			<div class="flex items-center gap-4">
				{#if data.store.logoUrl}
					<img src={data.store.logoUrl} alt={data.store.name} class="size-16 rounded-full" />
				{:else}
					<div 
						class="flex size-16 items-center justify-center rounded-full text-2xl font-bold text-white"
						style="background-color: {data.store.themeColor}"
					>
						{data.store.name.charAt(0)}
					</div>
				{/if}
				<div>
					<h1 class="text-3xl font-bold">{data.store.name}</h1>
					{#if data.store.subtitle}
						<p class="text-muted-foreground">{data.store.subtitle}</p>
					{/if}
					<Badge variant="outline" class="mt-2">{data.store.operatingMode}</Badge>
				</div>
			</div>
			{#if data.store.description}
				<p class="mt-4 max-w-2xl text-muted-foreground">{data.store.description}</p>
			{/if}
		</div>
	</header>

	<!-- Products -->
	<main class="container mx-auto px-6 py-12">
		{#if data.products.length === 0}
			<div class="py-24 text-center">
				<p class="text-xl text-muted-foreground">No products yet</p>
				<p class="mt-2 text-muted-foreground">Check back soon!</p>
			</div>
		{:else}
			<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{#each data.products as product}
					<Card class="overflow-hidden">
						{#if product.imageUrls?.[0]}
							<img 
								src={product.imageUrls[0]} 
								alt={product.title} 
								class="aspect-square w-full object-cover"
							/>
						{:else}
							<div class="flex aspect-square items-center justify-center bg-muted">
								<span class="text-4xl text-muted-foreground">📦</span>
							</div>
						{/if}
						<div class="p-4">
							<h3 class="font-semibold line-clamp-2">{product.title}</h3>
							<p class="mt-1 text-lg font-bold">
								{product.currency} {product.currentPrice.toFixed(2)}
							</p>
							<Button href="/store/{data.store.slug}/product/{product.id}" class="mt-3 w-full" size="sm">
								View Product
							</Button>
						</div>
					</Card>
				{/each}
			</div>
		{/if}
	</main>

	<!-- Footer -->
	<footer class="border-t py-8 text-center text-sm text-muted-foreground">
		<p>Powered by StorePlatform</p>
	</footer>
</div>
