<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { cn } from '$lib/utils';
	import {
		LayoutDashboard,
		Store,
		Package,
		BarChart3,
		Settings,
		ShoppingCart,
		Users,
		Link,
		LogOut,
		ChevronDown,
		Plus,
		Tag
	} from 'lucide-svelte';
	import type { Store as StoreType } from '$lib/server/db';

	type NavItem = {
		href: string;
		label: string;
		icon: typeof LayoutDashboard;
	};

	let { stores = [], currentStore = null }: { stores: StoreType[]; currentStore: StoreType | null } = $props();

	const navItems: NavItem[] = [
		{ href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
		{ href: '/dashboard/products', label: 'Products', icon: Package },
		{ href: '/dashboard/orders', label: 'Orders', icon: ShoppingCart },
		{ href: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
		{ href: '/dashboard/affiliates', label: 'Affiliates', icon: Link },
		{ href: '/dashboard/brands', label: 'Brands', icon: Tag },
		{ href: '/dashboard/customers', label: 'Customers', icon: Users },
		{ href: '/dashboard/settings', label: 'Store Settings', icon: Settings }
	];

	let showStoreDropdown = $state(false);

	function isActive(href: string, pathname: string): boolean {
		if (href === '/dashboard') return pathname === '/dashboard';
		return pathname.startsWith(href);
	}

	function selectStore(storeId: string) {
		showStoreDropdown = false;
		goto(`/dashboard?store=${storeId}`);
	}
</script>

<aside class="flex h-screen w-64 flex-col border-r bg-sidebar text-sidebar-foreground">
	<!-- Store Selector -->
	<div class="border-b p-3">
		{#if stores.length === 0}
			<a
				href="/dashboard/stores"
				class="flex items-center justify-center gap-2 rounded-lg border-2 border-dashed p-3 text-sm text-muted-foreground hover:border-primary hover:text-foreground"
			>
				<Plus class="size-4" />
				Create Store
			</a>
		{:else}
			<div class="relative">
				<button
					onclick={() => showStoreDropdown = !showStoreDropdown}
					class="flex w-full items-center justify-between rounded-lg bg-sidebar-accent p-3 text-left hover:bg-sidebar-accent/80"
				>
					<div class="flex items-center gap-3">
						<div
							class="flex size-8 items-center justify-center rounded-lg text-sm font-bold text-white"
							style="background-color: {currentStore?.themeColor || '#000'}"
						>
							{currentStore?.name.charAt(0) || 'S'}
						</div>
						<div class="min-w-0">
							<p class="truncate font-medium">{currentStore?.name || 'Select Store'}</p>
							<p class="truncate text-xs text-muted-foreground">{currentStore?.operatingMode}</p>
						</div>
					</div>
					<ChevronDown class="size-4 shrink-0" />
				</button>

				{#if showStoreDropdown}
					<div class="absolute left-0 right-0 top-full z-50 mt-1 rounded-lg border bg-popover p-1 shadow-lg">
						{#each stores as store}
							<button
								onclick={() => selectStore(store.id)}
								class="flex w-full items-center gap-3 rounded-md p-2 text-left text-sm hover:bg-accent"
								class:bg-accent={store.id === currentStore?.id}
							>
								<div
									class="flex size-6 items-center justify-center rounded text-xs font-bold text-white"
									style="background-color: {store.themeColor || '#000'}"
								>
									{store.name.charAt(0)}
								</div>
								<span class="truncate">{store.name}</span>
							</button>
						{/each}
						<hr class="my-1" />
						<a
							href="/dashboard/stores"
							class="flex items-center gap-3 rounded-md p-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
						>
							<Plus class="size-4" />
							Create New Store
						</a>
					</div>
				{/if}
			</div>
		{/if}
	</div>

	<!-- Navigation -->
	<nav class="flex-1 space-y-1 p-4">
		{#each navItems as item}
			{@const active = isActive(item.href, $page.url.pathname)}
			<a
				href={item.href}
				class={cn(
					'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
					active
						? 'bg-sidebar-accent text-sidebar-accent-foreground'
						: 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
				)}
			>
				<item.icon class="size-5" />
				{item.label}
			</a>
		{/each}
	</nav>

	<!-- Footer -->
	<div class="border-t p-4">
		<a
			href="/logout"
			class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
		>
			<LogOut class="size-5" />
			Logout
		</a>
	</div>
</aside>
