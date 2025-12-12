<script lang="ts">
	import { Button, Card, Badge } from '$lib/components/ui';

	let { data } = $props();

	function handleBuyClick() {
		window.open(data.product.originalUrl, '_blank');
	}
</script>

<svelte:head>
	<title>{data.product.title} - {data.store.name}</title>
	{#if data.product.description}
		<meta name="description" content={data.product.description} />
	{/if}
</svelte:head>

<div class="min-h-screen">
	<!-- Header -->
	<header class="border-b">
		<div class="container mx-auto flex items-center justify-between px-6 py-4">
			<a href="/store/{data.store.slug}" class="flex items-center gap-3">
				{#if data.store.logoUrl}
					<img src={data.store.logoUrl} alt={data.store.name} class="size-8 rounded-full" />
				{:else}
					<div 
						class="flex size-8 items-center justify-center rounded-full text-sm font-bold text-white"
						style="background-color: {data.store.themeColor}"
					>
						{data.store.name.charAt(0)}
					</div>
				{/if}
				<span class="font-semibold">{data.store.name}</span>
			</a>
			<Button href="/store/{data.store.slug}" variant="outline" size="sm">
				Back to Store
			</Button>
		</div>
	</header>

	<!-- Product -->
	<main class="container mx-auto px-6 py-12">
		<div class="grid gap-12 lg:grid-cols-2">
			<!-- Images -->
			<div>
				{#if data.product.imageUrls?.[0]}
					<img 
						src={data.product.imageUrls[0]} 
						alt={data.product.title}
						class="w-full rounded-lg"
					/>
					{#if data.product.imageUrls.length > 1}
						<div class="mt-4 grid grid-cols-4 gap-2">
							{#each data.product.imageUrls.slice(1, 5) as img}
								<img src={img} alt="" class="aspect-square rounded object-cover" />
							{/each}
						</div>
					{/if}
				{:else}
					<div class="flex aspect-square items-center justify-center rounded-lg bg-muted">
						<span class="text-8xl">📦</span>
					</div>
				{/if}
			</div>

			<!-- Details -->
			<div>
				<div class="mb-4 flex flex-wrap gap-2">
					<Badge variant="outline">{data.product.platform}</Badge>
					{#if data.product.category}
						<Badge variant="secondary">{data.product.category}</Badge>
					{/if}
				</div>

				<h1 class="text-3xl font-bold">{data.product.title}</h1>

				<p class="mt-4 text-4xl font-bold" style="color: {data.store.themeColor}">
					{data.product.currency} {data.product.currentPrice.toFixed(2)}
				</p>

				{#if data.product.description}
					<div class="prose mt-6 max-w-none">
						<p class="text-muted-foreground">{data.product.description}</p>
					</div>
				{/if}

				{#if data.product.aiEnhancedDescription}
					<Card class="mt-6 p-4">
						<h3 class="mb-2 font-semibold">AI Summary</h3>
						<p class="text-sm text-muted-foreground">{data.product.aiEnhancedDescription}</p>
					</Card>
				{/if}

				<div class="mt-8">
					<Button onclick={handleBuyClick} size="lg" class="w-full text-lg">
						Buy Now on {data.product.platform}
					</Button>
					<p class="mt-2 text-center text-sm text-muted-foreground">
						You'll be redirected to {data.product.platform}
					</p>
				</div>

				{#if data.product.tags?.length}
					<div class="mt-8 flex flex-wrap gap-2">
						{#each data.product.tags as tag}
							<Badge variant="outline" class="text-xs">{tag}</Badge>
						{/each}
					</div>
				{/if}
			</div>
		</div>
	</main>

	<!-- Footer -->
	<footer class="border-t py-8 text-center text-sm text-muted-foreground">
		<p>Powered by StorePlatform</p>
	</footer>
</div>
