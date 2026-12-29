(() => {
  "use strict";

  const PAGE_URL = "https://www.facebook.com/profile.php?id=100064371082490";
  const MIN_WIDTH = 180;
  const MAX_WIDTH = 500;
  const FRAME_HEIGHT = 600;

  function getPluginLocale() {
    return document.documentElement.lang.toLowerCase().startsWith("en")
      ? "en_US"
      : "ar_AR";
  }

  function mountFacebookPagePlugin() {
    const root = document.getElementById("facebook-page-plugin");
    const frameHost = root?.querySelector(".yrcs-fb__frame");
    if (!root || !frameHost) return;

    let previousWidth = 0;
    let previousLocale = "";

    function render() {
      const availableWidth = Math.floor(frameHost.clientWidth);
      if (!availableWidth) return;

      const width = Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, availableWidth));
      const locale = getPluginLocale();
      if (width === previousWidth && locale === previousLocale) return;
      previousWidth = width;
      previousLocale = locale;

      const params = new URLSearchParams({
        href: PAGE_URL,
        tabs: "timeline",
        width: String(width),
        height: String(FRAME_HEIGHT),
        small_header: "false",
        adapt_container_width: "true",
        hide_cover: "false",
        show_facepile: "false",
        locale
      });

      const iframe = document.createElement("iframe");
      iframe.title = locale === "en_US"
        ? "Yemeni Red Crescent Society – Aden Branch posts"
        : "منشورات الهلال الأحمر اليمني - فرع عدن";
      iframe.width = String(width);
      iframe.height = String(FRAME_HEIGHT);
      iframe.loading = "lazy";
      iframe.setAttribute("allow", "encrypted-media; clipboard-write; web-share");
      iframe.setAttribute("scrolling", "no");
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.src = `https://www.facebook.com/plugins/page.php?${params.toString()}`;
      frameHost.replaceChildren(iframe);
    }

    if ("ResizeObserver" in window) {
      new ResizeObserver(render).observe(frameHost);
    } else {
      window.addEventListener("resize", render, { passive: true });
    }

    // Update only the plugin locale when the document language changes.
    new MutationObserver(render).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"]
    });

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountFacebookPagePlugin, { once: true });
  } else {
    mountFacebookPagePlugin();
  }
})();
