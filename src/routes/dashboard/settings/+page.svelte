<script lang="ts">
	import { Card, Button, Input } from '$lib/components/ui';

	let { data } = $props();
</script>

<svelte:head>
	<title>Settings - Dashboard</title>
</svelte:head>

<div class="p-6">
	<div class="mb-8">
		<h1 class="text-3xl font-bold">Settings</h1>
		<p class="text-muted-foreground">Manage your account settings</p>
	</div>

	<div class="max-w-2xl space-y-6">
		<Card class="p-6">
			<h3 class="mb-4 text-lg font-semibold">Profile</h3>
			<div class="space-y-4">
				<div>
					<label class="mb-2 block text-sm font-medium">Email</label>
					<Input value={data.user.email} disabled />
				</div>
				<div>
					<label class="mb-2 block text-sm font-medium">Name</label>
					<Input value={data.user.name ?? ''} placeholder="Your name" />
				</div>
				<Button>Save Changes</Button>
			</div>
		</Card>

		<Card class="p-6">
			<h3 class="mb-4 text-lg font-semibold">Subscription</h3>
			<div class="flex items-center justify-between">
				<div>
					<p class="font-medium capitalize">{data.user.subscriptionTier} Plan</p>
					<p class="text-sm text-muted-foreground">
						{#if data.user.subscriptionTier === 'free'}
							Upgrade to unlock more features
						{:else}
							Your subscription is active
						{/if}
					</p>
				</div>
				<Button variant="outline">Manage Subscription</Button>
			</div>
		</Card>

		<Card class="p-6">
			<h3 class="mb-4 text-lg font-semibold">Danger Zone</h3>
			<p class="mb-4 text-sm text-muted-foreground">
				Once you delete your account, there is no going back.
			</p>
			<Button variant="destructive">Delete Account</Button>
		</Card>
	</div>
</div>
