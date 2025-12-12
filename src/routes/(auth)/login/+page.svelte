<script lang="ts">
	import { Button } from '$lib/components/ui';

	let { data } = $props();
</script>

<svelte:head>
	<title>Login - Store Platform</title>
</svelte:head>

<div class="flex min-h-screen items-center justify-center">
	<div class="w-full max-w-md space-y-8 p-8">
		<div class="text-center">
			<h1 class="text-3xl font-bold">Welcome back</h1>
			<p class="mt-2 text-muted-foreground">Sign in to manage your stores</p>
		</div>

		<Button href={data.authUrl} class="w-full" size="lg">
			Continue with AuthKit
		</Button>
	</div>
</div>
