export default async (req, res) => {
  const { reqHandler } = await import('../dist/standort/server/server.mjs');
  return reqHandler(req, res);
};
