<script lang="ts">
	import { Button, Card, ThemeToggle } from '$lib/components/ui';

	let { data } = $props();
</script>

<svelte:head>
	<title>Store Platform - Create Your Online Store</title>
</svelte:head>

<div class="min-h-screen">
	<!-- Header -->
	<header class="border-b">
		<div class="container mx-auto flex items-center justify-between px-6 py-4">
			<h1 class="text-xl font-bold">StorePlatform</h1>
			<div class="flex items-center gap-4">
				<ThemeToggle />
				{#if data.user}
					<Button href="/dashboard" variant="default">Dashboard</Button>
				{:else}
					<Button href="/login" variant="default">Sign In</Button>
				{/if}
			</div>
		</div>
	</header>

	<!-- Hero -->
	<section class="container mx-auto px-6 py-24 text-center">
		<h2 class="text-5xl font-bold tracking-tight">
			Build Your Store in Minutes
		</h2>
		<p class="mx-auto mt-6 max-w-2xl text-xl text-muted-foreground">
			Create affiliate storefronts, dropshipping stores, or full e-commerce shops. 
			AI-powered product optimization included.
		</p>
		<div class="mt-10 flex justify-center gap-4">
			{#if data.user}
				<Button href="/dashboard" size="lg">Go to Dashboard</Button>
			{:else}
				<Button href="/login" size="lg">Get Started</Button>
			{/if}
			<Button href="#features" variant="outline" size="lg">Learn More</Button>
		</div>
	</section>

	<!-- Features -->
	<section id="features" class="container mx-auto px-6 py-24">
		<h3 class="mb-12 text-center text-3xl font-bold">Three Ways to Sell</h3>
		<div class="grid gap-8 md:grid-cols-3">
			<Card class="p-6">
				<h4 class="text-xl font-semibold">Affiliate Store</h4>
				<p class="mt-2 text-muted-foreground">
					Curate products and earn commissions. No inventory needed.
				</p>
			</Card>
			<Card class="p-6">
				<h4 class="text-xl font-semibold">Dropshipping</h4>
				<p class="mt-2 text-muted-foreground">
					Sell products without holding stock. We handle fulfillment.
				</p>
			</Card>
			<Card class="p-6">
				<h4 class="text-xl font-semibold">Full Store</h4>
				<p class="mt-2 text-muted-foreground">
					Complete e-commerce with inventory, orders, and payments.
				</p>
			</Card>
		</div>
	</section>

	<!-- Footer -->
	<footer class="border-t">
		<div class="container mx-auto px-6 py-8 text-center text-muted-foreground">
			<p>&copy; {new Date().getFullYear()} StorePlatform. All rights reserved.</p>
		</div>
	</footer>
</div>
