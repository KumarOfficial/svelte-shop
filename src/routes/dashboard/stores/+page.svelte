<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button, Card, Input, Badge } from '$lib/components/ui';

	let { data, form } = $props();
	let showForm = $state(false);
	let slug = $state('');

	function generateSlug(name: string) {
		slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
	}
</script>

<svelte:head>
	<title>My Stores - Dashboard</title>
</svelte:head>

<div class="container mx-auto p-6">
	<div class="mb-8 flex items-center justify-between">
		<div>
			<h1 class="text-3xl font-bold">My Stores</h1>
			<p class="text-muted-foreground">Manage your storefronts</p>
		</div>
		<Button onclick={() => showForm = !showForm}>
			{showForm ? 'Cancel' : 'Create Store'}
		</Button>
	</div>

	{#if form?.error}
		<div class="mb-6 rounded-lg border border-destructive bg-destructive/10 p-4 text-destructive">
			{form.error}
		</div>
	{/if}

	{#if showForm}
		<Card class="mb-8 p-6">
			<h2 class="mb-4 text-xl font-semibold">Create New Store</h2>
			<form method="POST" action="?/create" use:enhance class="space-y-4">
				<div>
					<label for="name" class="mb-2 block text-sm font-medium">Store Name</label>
					<Input
						id="name"
						name="name"
						placeholder="My Awesome Store"
						oninput={(e) => generateSlug(e.currentTarget.value)}
						required
					/>
				</div>

				<div>
					<label for="slug" class="mb-2 block text-sm font-medium">Store URL</label>
					<div class="flex items-center gap-2">
						<span class="text-muted-foreground">store/</span>
						<Input
							id="slug"
							name="slug"
							bind:value={slug}
							placeholder="my-awesome-store"
							required
						/>
					</div>
				</div>

				<div>
					<label for="operatingMode" class="mb-2 block text-sm font-medium">Store Type</label>
					<select
						id="operatingMode"
						name="operatingMode"
						class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
					>
						<option value="affiliate">Affiliate Store</option>
						<option value="dropship">Dropshipping Store</option>
						<option value="fullstore">Full E-commerce Store</option>
					</select>
				</div>

				<div>
					<label for="description" class="mb-2 block text-sm font-medium">Description</label>
					<textarea
						id="description"
						name="description"
						rows="3"
						placeholder="What's your store about?"
						class="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
					></textarea>
				</div>

				<Button type="submit">Create Store</Button>
			</form>
		</Card>
	{/if}

	{#if data.stores.length === 0}
		<Card class="p-12 text-center">
			<p class="text-muted-foreground">No stores yet. Create your first store to get started.</p>
		</Card>
	{:else}
		<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
			{#each data.stores as store}
				<Card class="p-6">
					<div class="mb-4 flex items-start justify-between">
						<div>
							<h3 class="font-semibold">{store.name}</h3>
							<p class="text-sm text-muted-foreground">/store/{store.slug}</p>
						</div>
						<Badge variant={store.isActive ? 'default' : 'secondary'}>
							{store.isActive ? 'Active' : 'Inactive'}
						</Badge>
					</div>
					<Badge variant="outline" class="mb-4">{store.operatingMode}</Badge>
					{#if store.description}
						<p class="mb-4 text-sm text-muted-foreground">{store.description}</p>
					{/if}
					<div class="flex gap-2">
						<Button href="/dashboard/stores/{store.id}" variant="outline" size="sm">
							Manage
						</Button>
						<Button href="/store/{store.slug}" variant="ghost" size="sm">
							View
						</Button>
					</div>
				</Card>
			{/each}
		</div>
	{/if}
</div>
