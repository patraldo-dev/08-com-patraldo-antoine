import { redirect } from '@sveltejs/kit';

// The Worlds engine used to write /worlds/<id> into browser history although no
// page ever lived there, so following one of those addresses was a 404. Send it
// to the Worlds page, which opens the requested world from ?world=.
export function load({ params }) {
	redirect(308, `/worlds?world=${encodeURIComponent(params.worldId)}`);
}
