<script lang="ts">
	import './layout.css';
	import type { LayoutProps } from './$types';
	import Shell from '#lib/components/Shell.svelte';

	let { children }: LayoutProps = $props();
</script>

<Shell>
	{@render children()}
</Shell>
