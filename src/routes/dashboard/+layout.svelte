<script lang="ts">
	import { Sidebar, Header } from '$lib/components/dashboard';

	let { data, children } = $props();
</script>

<div class="flex h-screen overflow-hidden">
	<Sidebar stores={data.stores} currentStore={data.currentStore} />
	<div class="flex flex-1 flex-col overflow-hidden">
		<Header user={data.user} />
		<main class="flex-1 overflow-y-auto bg-muted/30">
			{@render children()}
		</main>
	</div>
</div>
