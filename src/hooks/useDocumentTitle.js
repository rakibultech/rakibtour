import { useEffect } from "react";

const SITE_NAME = "RakibTour";

/**
 * Sets the document title (and optionally the meta description) for the
 * page it's called from. No router/head library needed — this is a plain
 * static site, so a tiny effect is enough to give every route its own
 * title and description for SEO/tab-clarity.
 *
 * @param {string} title - Page-specific title, e.g. "Tours".
 * @param {string} [description] - Page-specific meta description.
 */
export default function useDocumentTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }
  }, [title, description]);
}
