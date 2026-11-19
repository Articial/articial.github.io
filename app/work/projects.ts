export const projects = [
  {
    slug: "mgj-operations", number: "01", title: "Making catalog work clearer", context: "MGJ / Cardinal · Internship · Jun–Aug 2026", kind: "Operations process",
    summary: "I mapped catalog handoffs, structured an Excel description workflow, and turned a storefront review into prioritized recommendations.",
    intro: "During my e-commerce operations internship at PT Multi Garmenjaya (Cardinal), I worked with the Marketing Online team to understand how product information moves from source records to storefronts.",
    role: "E-commerce Operations Intern, Marketing Online. My contribution covered workflow mapping, spreadsheet preparation, storefront review, and recommendations. I was not responsible for a company-wide production rollout.",
    sections: [
      { title: "Start with the handoffs", text: "I mapped product data and catalog workflows across Shopify, Jubelio, Shopee, Blibli, and TikTok Shop. I focused on where information came from, what needed checking, and what the next person needed to continue the work." },
      { title: "Make preparation repeatable", text: "I designed an Excel-based product description workflow using item and BOM code matching, structured prompts, and validation checks. The aim was more consistent preparation, not an unreviewed automatic publishing pipeline." },
      { title: "Turn observations into decisions", text: "I reviewed navigation, product pages, search, cart, and checkout, then organized observations into a prioritized improvement backlog. I also prepared a proof of concept and a digital operations roadmap, and presented recommendations to company leadership." },
      { title: "What I took forward", text: "I learned to separate a useful recommendation from a production commitment. A clearer handoff, explicit source data, and a review step matter before adding more automation." },
    ],
    limit: "This is a sanitized process account. I do not publish company datasets, internal figures, customer information, dashboards, or internship documents. Proof of concept and roadmap work are proposals, not evidence of a production implementation or measured business results.",
  },
  {
    slug: "sora-living", number: "02", title: "SORA Living", context: "Personal concept · Fictional business", kind: "Browser-local prototype",
    summary: "I explored how a fictional interiors business could present its services, help people browse a collection, and make operational handoffs easier to understand.",
    intro: "I use SORA Living as a fictional business to explore connected business needs without presenting a real client or a live commerce integration. The project contains a Studio website, Shop, Operations, and Connect demonstrations.",
    role: "Personal concept and frontend implementation. I worked on the interface, content structure, and local interactions around a fictional interiors business. Licensed reference photography is illustration, not my completed interior work.",
    sections: [
      { title: "One business, different tasks", text: "Studio explains services and collections. Shop explores product discovery, details, and a local cart. Operations simulates inventory and order workflows. Connect simulates inquiry assignment, quotation approval, and follow-up." },
      { title: "Keep the boundary visible", text: "I treated the Shop as a browser-local prototype and the internal tools as local simulations. Each demonstration keeps separate local state; shared fictional IDs do not mean live synchronization. Shopify and payment processing are not connected." },
      { title: "What this lets me explore", text: "I can examine how a customer-facing interface relates to operational records, and where clear status, validation, and handoff language are needed. The work is an interface experiment, not a claim that a real business runs on this system." },
    ],
    limit: "Nothing in these demonstrations sends messages, submits inquiries, places orders, or synchronizes external systems. No live checkout, Shopify, or ERP integration is claimed. The homepage shows the original public Studio preview for local review, not proof of completed client interiors or a live connected business. Pixel-safety review remains pending before publication.",
  },
  {
    slug: "chat-saver", number: "03", title: "Chat Saver", context: "Personal utility · Chat Bridge Exporter", kind: "Chrome extension",
    summary: "I built a local-first utility to export the conversation visible in an active browser tab as Markdown, JSON, plain text, or a ZIP bundle.",
    intro: "When I want to continue a conversation elsewhere, the useful context should be readable outside the original chat interface. Chat Saver, named Chat Bridge Exporter in its current source, focuses on that small task.",
    role: "Personal browser utility. I worked on active-tab extraction and export packaging, with output that can be inspected and reused instead of tied to another account service.",
    sections: [
      { title: "Read what is already visible", text: "The extension injects a content script into the active tab when requested. It reads the DOM that the browser has rendered, using provider selectors and generic message heuristics. It does not retrieve hidden server-side chat history." },
      { title: "Keep the output portable", text: "Exports can be Markdown, JSON, plain text, or a ZIP bundle. The ZIP can include accessible detected attachments and an attachment manifest. If an original image is inaccessible, a visible preview may be saved instead." },
      { title: "Design around the limits", text: "Virtualized conversations may require older turns to be brought into view. Attachment metadata alone cannot recover a file. Provider markup changes, so extraction is best-effort. I do not present this utility as an account backup or a way around platform access controls." },
    ],
    limit: "Only rendered content and accessible attachments can be exported. Preview images can be lower resolution. Browser-extension end-to-end behavior has not been reverified for this portfolio release. This is a utility, not a hosted synchronization service.",
    href: "https://github.com/Articial/chat-saver", linkLabel: "View Chat Saver source and install guide",
  },
] as const;
