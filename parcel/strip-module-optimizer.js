const { Optimizer } = require('@parcel/plugin');
const { blobToString } = require('@parcel/utils');

module.exports = new Optimizer({
    async optimize({ contents, bundle, map }) {
        if (bundle.type !== 'html') return { contents, map };
        const html = await blobToString(contents);
        const out = html
            .replace(
                /<script([^>]*?)\s+type=(["'])module\2([^>]*)><\/script>/gi,
                '<script$1$3 defer></script>'
            )
            .replace(/<link[^>]+rel=(["'])modulepreload\1[^>]*>/gi, '');
        return { contents: out, map };
    },
});
