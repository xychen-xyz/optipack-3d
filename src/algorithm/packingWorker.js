importScripts('./binPacking.js');

const engine = new BinPackingEngine();

self.addEventListener('message', (event) => {
    const { id, container, items, options } = event.data || {};
    try {
        const result = engine.pack(container, items, options);
        self.postMessage({ id, ok: true, result, items });
    } catch (err) {
        self.postMessage({
            id,
            ok: false,
            error: err && err.message ? err.message : String(err)
        });
    }
});
