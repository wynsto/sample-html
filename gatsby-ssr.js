const React = require("react");

const ADSENSE_SCRIPT =
  "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5537733186606880";

exports.onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    React.createElement("script", {
      key: "adsense-script",
      async: true,
      src: ADSENSE_SCRIPT,
      crossorigin: "anonymous",
    }),
  ]);
};
