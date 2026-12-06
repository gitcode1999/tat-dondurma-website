// Serve the digital menu at the root of its dedicated hostname.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname.toLowerCase() === 'menu.tatpastanesi.com' && url.pathname === '/') {
    url.pathname = '/menu/';
    return context.env.ASSETS.fetch(new Request(url, context.request));
  }
  return context.next();
}
