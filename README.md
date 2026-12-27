# dsh-deepseek-chat-switch

One window, two products for DeepSeek Harness. The DSH titlebar and left sidebar stay put; the whale + chevron product button lives in the sidebar brand (black `HARNESS` / blue `CHAT`), and the right content area switches between the Harness workspace and the real free DeepSeek web chat (`chat.deepseek.com`). After a page refresh or plugin reload, the last product and chat-sidebar layout comes back automatically.

- Same product button and arrow position in both modes.
- Content-area switch, not a full-screen overlay; the app menu, window buttons and DSH sidebar remain.
- Real account login; the token is captured locally for the next entry.
- The website's own sidebar can be shown or hidden from the product menu. Opening it hides the DSH sidebar and lets the chat sidebar take its place; the product switch becomes a blue whale + `deepseek CHAT` row at the chat sidebar's top-left. If the last layout was CHAT with this sidebar open, a refresh restores that layout instead of showing the Harness sidebar first. The left whale in that row reloads the web chat; the wordmark/chevron opens the product menu. Closing restores the DSH sidebar.
- While CHAT is active, click the website's own little blue whale at the top-left of the chat page to reload the web chat. There is no separate refresh button; the whale itself is the control (subtle blue highlight on hover). Handy after chatting on another device.
- One extra Chromium renderer only while the chat is open; destroyed on return.

Full usage and limitations: [docs/DETAIL.md](docs/DETAIL.md).

## Install on another computer

This is a DeepSeek Harness Desktop bundle, not a standalone app.

1. Unzip the shareable package and keep the whole folder together.
2. In DSH Desktop, open **Plugins**, choose **Add plugin**, and select the extracted folder (the one containing `package.json`).
3. Restart DSH if the new entry asks for it; then use the whale menu in the sidebar brand.
4. Sign in to DeepSeek separately on each machine. The saved token stays on that machine and is never part of this package.

The plugin needs DSH Desktop; a plain Web profile or mobile browser cannot lease the embedded page.

## Compatibility and DSH updates

Built and verified with **DSH Desktop 0.2.2-rc.5** on Windows. A profile-installed bundle is not deleted by a DSH update, but this plugin depends on DSH Client slots (`sidebar.brand.*`, `shell.overlay`), DSH theme variables, the Desktop `window.dshDesktop.browser` lease, and the current `chat.deepseek.com` DOM. A DSH or website update can therefore change or break it.

The package declares `engines.dsh: >=0.2.2-rc.5` as a minimum, not a compatibility promise. After a DSH update, test switching, login, and the web-sidebar toggle; if a surface changed, update the plugin. A local `link:` install also breaks if you move or delete its folder — install a copied/packed folder for a durable setup.

## Download

- GitHub repository: <https://github.com/kuimaolin-commits/dsh-deepseek-chat-switch>
- Releases (zip package): <https://github.com/kuimaolin-commits/dsh-deepseek-chat-switch/releases>

## License

MIT — see [LICENSE](LICENSE).

This is an unofficial plugin. The whale and DeepSeek wordmark are DeepSeek product marks, used only to identify the two products being switched between.
