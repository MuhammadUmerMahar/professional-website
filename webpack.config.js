
const path = require("path");
const CopyPlugin = require("copy-webpack-plugin");

module.exports = {
    mode: "production",

    entry: "./script.js",

    output: {
        path: path.resolve(__dirname, "dist"),
        filename: "bundle.js",
        clean: true
    },

    plugins: [
        new CopyPlugin({
            patterns: [
                {
                    from: "index.html",
                    to: "index.html",
                    transform(content) {
                        return content.toString().replace(
                            '<script src="script.js" defer></script>',
                            '<script src="bundle.js" defer></script>'
                        );
                    }
                },
                {
                    from: "style.css",
                    to: "style.css"
                },
                {
                    from: "favicon.svg",
                    to: "favicon.svg"
                }
            ]
        })
    ]
};
