<script lang="ts">
	import { ThemeToggle } from '$lib/components/ui';
	import { Bell, Search } from 'lucide-svelte';
	import type { AuthUser } from '$lib/server/auth';

	let { user }: { user: AuthUser } = $props();
</script>

<header class="flex h-16 items-center justify-between border-b bg-background px-6">
	<!-- Search -->
	<div class="flex items-center gap-4">
		<div class="relative">
			<Search class="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
			<input
				type="search"
				placeholder="Search..."
				class="h-9 w-64 rounded-md border bg-background pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
			/>
		</div>
	</div>

	<!-- Right side -->
	<div class="flex items-center gap-4">
		<ThemeToggle />
		<button class="rounded-md p-2 hover:bg-accent">
			<Bell class="size-5" />
		</button>
		<div class="flex items-center gap-3">
			{#if user.avatarUrl}
				<img src={user.avatarUrl} alt="" class="size-8 rounded-full" />
			{:else}
				<div class="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
					{user.name?.charAt(0) || user.email.charAt(0).toUpperCase()}
				</div>
			{/if}
			<div class="hidden text-sm md:block">
				<p class="font-medium">{user.name || 'User'}</p>
				<p class="text-xs text-muted-foreground">{user.subscriptionTier}</p>
			</div>
		</div>
	</div>
</header>
