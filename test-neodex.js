// lancé par le test « local » de NeoDex : le décor volcano se dessine en shaders ; en 3.6.1 son dessin vient de son plugin (decor.json),
// vérifié par NeoDex ; l'empreinte d'une image à graine fixe se compare d'une version à l'autre ; capture de l'accueil
module.exports = async ({ js, sleep, shot = async () => {} }) => {
  const r = await js(`(async () => {
    if (!await needGL('volcano')) return { gl: false };
    const o = await GLX.make('volcano', 320, 180, .5, {}); const c = document.createElement('canvas'); c.width = 320; c.height = 180; const x = c.getContext('2d'); o.draw(4000, x); o.free();
    const p = x.getImageData(0, 0, 320, 180).data; let h = 0; for (let i = 0; i < p.length; i += 4) h = (h * 31 + p[i] * 7 + p[i + 1] * 3 + p[i + 2]) >>> 0;
    return { gl: true, plugin: !!decorMini['volcano'], h: h.toString(16) }; })()`);
  if (!r.gl) throw new Error('le décor ne se dessine pas en shaders');
  await js(`(setScene('volcano'), 0)`); for (let i = 0; i < 40 && !await js(`glx?.k === 'volcano' && document.body.dataset.gl === ''`); i++) await sleep(500);
  await sleep(1500); await shot('accueil');
  return 'shaders ' + (r.plugin ? 'venus du plugin' : 'du cœur') + ' · empreinte ' + r.h;
};
