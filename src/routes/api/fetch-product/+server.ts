import { json } from '@sveltejs/kit';
import { fetchProductSchema } from '$lib/server/validators';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request, platform }) => {
	const body = await request.json();
	const parsed = fetchProductSchema.safeParse(body);

	if (!parsed.success) {
		return json({ error: parsed.error.issues[0].message }, { status: 400 });
	}

	const { url } = parsed.data;

	const apiKey = platform?.env?.LINKPREVIEW_API_KEY || '9607a04bd44698a2afec8a5a9e6dd7cb';

	try {
		const response = await fetch('https://api.linkpreview.net', {
			method: 'POST',
			headers: { 'X-Linkpreview-Api-Key': apiKey },
			body: JSON.stringify({ q: url })
		});

		if (!response.ok) {
			throw new Error('Failed to fetch preview');
		}

		const data = await response.json();

		// Try to extract price from description if available
		let price = null;
		let currency = 'USD';
		if (data.description) {
			// Common price patterns
			const priceMatch = data.description.match(/[\$\€\£\₹][\d,]+\.?\d*/);
			if (priceMatch) {
				const priceStr = priceMatch[0];
				currency = priceStr[0] === '$' ? 'USD' : priceStr[0] === '€' ? 'EUR' : priceStr[0] === '£' ? 'GBP' : priceStr[0] === '₹' ? 'INR' : 'USD';
				price = parseFloat(priceStr.slice(1).replace(/,/g, ''));
			}
		}

		return json({
			title: data.title || '',
			description: data.description || '',
			image: data.image || '',
			price,
			currency,
			siteName: data.siteName || ''
		});
	} catch (error) {
		console.error('Error fetching product preview:', error);
		return json({ error: 'Failed to fetch product details' }, { status: 500 });
	}
};
