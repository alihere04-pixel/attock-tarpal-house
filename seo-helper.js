// SEO Helper - Reusable, future-ready system for ATTOCK TARPAL HOUSE
// Usage: SEO.setup({ canonical, robots, description, ogTitle, ogDescription, ogUrl })
// Call this ONLY after successful variant validation (inside renderProduct/renderGrade)
const SEO = {
  setup: function(config) {
    if (!config) return;

    // Set canonical URL (self-referencing, absolute)
    if (config.canonical) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = config.canonical;
    }

    // Set meta robots (only when explicitly provided, e.g. 'noindex,follow')
    if (config.robots) {
      let meta = document.querySelector('meta[name="robots"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'robots';
        document.head.appendChild(meta);
      }
      meta.content = config.robots;
    }

    // Set meta description
    if (config.description) {
      let meta = document.querySelector('meta[name="description"]');
      if (meta) meta.content = config.description;
    }

    // Set Open Graph tags
    if (config.ogTitle) {
      let meta = document.querySelector('meta[property="og:title"]');
      if (meta) meta.content = config.ogTitle;
    }
    if (config.ogDescription) {
      let meta = document.querySelector('meta[property="og:description"]');
      if (meta) meta.content = config.ogDescription;
    }
    if (config.ogUrl) {
      let meta = document.querySelector('meta[property="og:url"]');
      if (meta) meta.content = config.ogUrl;
    }

    // Set JSON-LD Product structured data
    if (config.jsonLd) {
      let existing = document.querySelector('script[type="application/ld+json"]');
      if (existing) {
        existing.remove();
      }
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(config.jsonLd);
      document.head.appendChild(script);
    }
  }
};
