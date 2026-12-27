# Changelog

## 1.1.5

- Persist the last product mode and website-sidebar state in `localStorage`.
- After a page refresh or plugin reload, restore CHAT and automatically reopen the website sidebar when that was the last layout, instead of showing the Harness sidebar.
- Persist sidebar changes made through the product menu, the page's own sidebar controls, and automatic sidebar polling.

## 1.1.4

- Refresh the chat page by clicking the whale at the left of the floating `deepseek CHAT` brand row while the website sidebar is expanded.
- Keep the website sidebar open across a refresh triggered from that brand row.

## 1.1.3

- Move refresh onto the website's own top-left blue whale; remove the separate top-bar refresh button and the duplicate overlay whale.

## 1.1.2

- Add a refresh control for the embedded web chat.

## 1.1.1

- Remove the secondary product-menu entry from the DSH sidebar footer, leaving the sidebar brand as the single switch entry point.

## 1.1.0

- Make the plugin packageable/distributable with `npm run build:client`, an `engines.dsh` minimum, and installation/compatibility documentation.

## 1.0.0

- Initial DeepSeek Harness plugin: switch between the Harness workspace and the real free DeepSeek web chat, with account login and a content-area layout.
