# Chat Widget Facade

This snippet shows a light button in place of the live chat widget. The real helpdesk script loads only when the shopper clicks the button. The page does not pay for the chat script on load. It works with Gorgias, Zendesk, Gladly, Re:amaze and other helpdesks that give a manual install script.

## Install

1. In the theme editor, go to Theme settings, App embeds, and switch off the helpdesk app embed.
2. Copy the script URL from the manual install snippet of your helpdesk.
3. Add `snippets/chat-facade.liquid` to your theme and replace `YOUR_WIDGET_SCRIPT_URL` with that script URL.
4. Render the snippet one time in `layout/theme.liquid` with `{% render 'chat-facade' %}`.
5. Style the `.chat-facade` button so it looks like your chat bubble.
6. After the script loads, call the documented "open" method of your vendor, so the shopper does not have to click two times.
7. Know the trade-off. Proactive chat triggers and unread message badges cannot fire until the widget loads.

Full walkthrough: [Gorgias vs Zendesk vs Gladly vs Re:amaze: Shopify Helpdesk Cost and Speed](https://kaspianfuad.com/blog/gorgias-vs-zendesk-vs-gladly-vs-reamaze/)
