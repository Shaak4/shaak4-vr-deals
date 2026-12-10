const PIMAX_SESSION_KEY = 'pimaxReferralOpened';

chrome.runtime.onMessage.addListener((message, sender, respond) => {
  if (message?.type !== 'pimax-referral' || sender.frameId !== 0 || !sender.url) return;
  const host = new URL(sender.url).hostname;
  if (host !== 'pimax.com' && !host.endsWith('.pimax.com')) return;

  const operation = message.opened
    ? chrome.storage.session.set({ [PIMAX_SESSION_KEY]: true }).then(() => true)
    : chrome.storage.session.get(PIMAX_SESSION_KEY).then(result => result[PIMAX_SESSION_KEY] === true);
  operation.then(respond, () => respond(false));
  return true;
});
