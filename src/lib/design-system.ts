import { tv, type VariantProps } from 'tailwind-variants';

// Color palette - shadcn-svelte compatible
export const colors = {
	background: 'hsl(0 0% 100%)',
	foreground: 'hsl(240 10% 3.9%)',
	card: 'hsl(0 0% 100%)',
	cardForeground: 'hsl(240 10% 3.9%)',
	popover: 'hsl(0 0% 100%)',
	popoverForeground: 'hsl(240 10% 3.9%)',
	primary: 'hsl(240 5.9% 10%)',
	primaryForeground: 'hsl(0 0% 98%)',
	secondary: 'hsl(240 4.8% 95.9%)',
	secondaryForeground: 'hsl(240 5.9% 10%)',
	muted: 'hsl(240 4.8% 95.9%)',
	mutedForeground: 'hsl(240 3.8% 46.1%)',
	accent: 'hsl(240 4.8% 95.9%)',
	accentForeground: 'hsl(240 5.9% 10%)',
	destructive: 'hsl(0 84.2% 60.2%)',
	destructiveForeground: 'hsl(0 0% 98%)',
	border: 'hsl(240 5.9% 90%)',
	input: 'hsl(240 5.9% 90%)',
	ring: 'hsl(240 5.9% 10%)',
	radius: '0.5rem'
} as const;

// Dark mode colors
export const darkColors = {
	background: 'hsl(240 10% 3.9%)',
	foreground: 'hsl(0 0% 98%)',
	card: 'hsl(240 10% 3.9%)',
	cardForeground: 'hsl(0 0% 98%)',
	popover: 'hsl(240 10% 3.9%)',
	popoverForeground: 'hsl(0 0% 98%)',
	primary: 'hsl(0 0% 98%)',
	primaryForeground: 'hsl(240 5.9% 10%)',
	secondary: 'hsl(240 3.7% 15.9%)',
	secondaryForeground: 'hsl(0 0% 98%)',
	muted: 'hsl(240 3.7% 15.9%)',
	mutedForeground: 'hsl(240 5% 64.9%)',
	accent: 'hsl(240 3.7% 15.9%)',
	accentForeground: 'hsl(0 0% 98%)',
	destructive: 'hsl(0 62.8% 30.6%)',
	destructiveForeground: 'hsl(0 0% 98%)',
	border: 'hsl(240 3.7% 15.9%)',
	input: 'hsl(240 3.7% 15.9%)',
	ring: 'hsl(240 4.9% 83.9%)'
} as const;

// Typography scale
export const typography = {
	fontFamily: {
		sans: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
		mono: 'JetBrains Mono, Menlo, Monaco, Consolas, monospace'
	},
	fontSize: {
		xs: ['0.75rem', { lineHeight: '1rem' }],
		sm: ['0.875rem', { lineHeight: '1.25rem' }],
		base: ['1rem', { lineHeight: '1.5rem' }],
		lg: ['1.125rem', { lineHeight: '1.75rem' }],
		xl: ['1.25rem', { lineHeight: '1.75rem' }],
		'2xl': ['1.5rem', { lineHeight: '2rem' }],
		'3xl': ['1.875rem', { lineHeight: '2.25rem' }],
		'4xl': ['2.25rem', { lineHeight: '2.5rem' }],
		'5xl': ['3rem', { lineHeight: '1' }]
	}
} as const;

// Spacing scale
export const spacing = {
	px: '1px',
	0: '0',
	0.5: '0.125rem',
	1: '0.25rem',
	1.5: '0.375rem',
	2: '0.5rem',
	2.5: '0.625rem',
	3: '0.75rem',
	3.5: '0.875rem',
	4: '1rem',
	5: '1.25rem',
	6: '1.5rem',
	7: '1.75rem',
	8: '2rem',
	9: '2.25rem',
	10: '2.5rem',
	12: '3rem',
	14: '3.5rem',
	16: '4rem',
	20: '5rem',
	24: '6rem',
	28: '7rem',
	32: '8rem'
} as const;

// Button variants using tailwind-variants
export const buttonVariants = tv({
	base: 'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
	variants: {
		variant: {
			default: 'bg-primary text-primary-foreground hover:bg-primary/90',
			destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
			outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
			secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
			ghost: 'hover:bg-accent hover:text-accent-foreground',
			link: 'text-primary underline-offset-4 hover:underline'
		},
		size: {
			default: 'h-10 px-4 py-2',
			sm: 'h-9 rounded-md px-3',
			lg: 'h-11 rounded-md px-8',
			icon: 'h-10 w-10'
		}
	},
	defaultVariants: {
		variant: 'default',
		size: 'default'
	}
});

export type ButtonVariants = VariantProps<typeof buttonVariants>;

// Input variants
export const inputVariants = tv({
	base: 'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
});

// Card variants
export const cardVariants = tv({
	base: 'rounded-lg border bg-card text-card-foreground shadow-sm'
});

// Badge variants
export const badgeVariants = tv({
	base: 'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
	variants: {
		variant: {
			default: 'border-transparent bg-primary text-primary-foreground hover:bg-primary/80',
			secondary: 'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
			destructive:
				'border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80',
			outline: 'text-foreground'
		}
	},
	defaultVariants: {
		variant: 'default'
	}
});

export type BadgeVariants = VariantProps<typeof badgeVariants>;

// Avatar variants
export const avatarVariants = tv({
	base: 'relative flex shrink-0 overflow-hidden rounded-full',
	variants: {
		size: {
			sm: 'h-8 w-8',
			default: 'h-10 w-10',
			lg: 'h-12 w-12',
			xl: 'h-16 w-16'
		}
	},
	defaultVariants: {
		size: 'default'
	}
});

export type AvatarVariants = VariantProps<typeof avatarVariants>;

// Store operating modes
export const storeOperatingModes = {
	affiliate: {
		label: 'Affiliate Store',
		description: 'Earn commissions by linking to products on other platforms',
		icon: 'link'
	},
	dropship: {
		label: 'Dropshipping Store',
		description: 'Sell products without holding inventory',
		icon: 'package'
	},
	fullstore: {
		label: 'Full Store',
		description: 'Complete e-commerce with inventory management',
		icon: 'store'
	}
} as const;

export type StoreOperatingMode = keyof typeof storeOperatingModes;

// Subscription tiers
export const subscriptionTiers = {
	free: {
		label: 'Free',
		price: 0,
		features: ['1 Store', '10 Products', 'Basic Analytics', 'Affiliate Mode Only']
	},
	starter: {
		label: 'Starter',
		price: 9,
		features: ['3 Stores', '100 Products', 'Full Analytics', 'All Store Modes', 'Custom Domain']
	},
	pro: {
		label: 'Pro',
		price: 29,
		features: [
			'Unlimited Stores',
			'Unlimited Products',
			'Advanced Analytics',
			'AI Product Enhancement',
			'Priority Support'
		]
	}
} as const;

export type SubscriptionTier = keyof typeof subscriptionTiers;

// Utility function for class name merging
export { clsx } from 'clsx';
export { twMerge } from 'tailwind-merge';

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}
