const dns = require("dns/promises");
const disposableDomains = require("disposable-email-domains");

exports.isDisposableEmail = (email) => {
  const domain = email.split("@")[1];
  return disposableDomains.includes(domain);
};

exports.hasMXRecord = async (email) => {
  const domain = email.split("@")[1];
  try {
    const records = await dns.resolveMx(domain);
    return records.length > 0;
  } catch {
    return false;
  }
};
