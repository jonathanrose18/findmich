export default async (req, res) => {
  const { reqHandler } = await import('../dist/findmich/server/server.mjs');
  return reqHandler(req, res);
};
