import type { TrustSlug } from './site-seo';
import type { Locale } from '../vloamclip/i18n/config';
import { localePath } from '../vloamclip/i18n/ui';
import { euTrustPages, type EuLocale } from './trust-i18n';

type TrustLang = 'en' | 'zh';

function trustLang(lang: Locale | TrustLang): TrustLang {
  return lang === 'zh' ? 'zh' : 'en';
}

function isEuLocale(lang: string): lang is EuLocale {
  return lang in euTrustPages;
}
export type TrustProduct = 'vloamdb' | 'vloamclip';
export type { TrustSlug };

export type { TrustSection, TrustPageContent } from './trust-types';
import type { TrustPageContent } from './trust-types';

/**
 * Operator identity for Waffo Pancake review.
 * Fill `emails.support` with a monitored inbox (QQ mail is fine).
 */
import { TRUST_OPERATOR } from './trust-operator';
export { TRUST_OPERATOR };


const UPDATED = '2026-08-28';

const PRODUCT_NAME: Record<TrustProduct, Record<TrustLang, string>> = {
  vloamdb: { en: 'VloamDb', zh: 'VloamDb' },
  vloamclip: { en: 'VloamClip', zh: 'VloamClip' },
};

const PRODUCT_DESC: Record<TrustProduct, Record<TrustLang, string>> = {
  vloamdb: {
    en: 'a desktop MySQL client for macOS and Windows',
    zh: '面向 macOS / Windows 的桌面端 MySQL 客户端',
  },
  vloamclip: {
    en: 'a desktop clipboard manager for macOS and Windows',
    zh: '面向 macOS / Windows 的桌面端剪切板管理器',
  },
};

const PRODUCT_CORE: Record<TrustProduct, Record<TrustLang, string>> = {
  vloamdb: {
    en: 'connect to MySQL databases, search tables, write and run SQL, and review results locally',
    zh: '连接 MySQL、搜索数据表、编写并执行 SQL，并在本地查看结果',
  },
  vloamclip: {
    en: 'keep clipboard history, favorites, and a paste queue on their device',
    zh: '在本机保存剪切板历史、常用项与粘贴队列',
  },
};

const SITE_URL: Record<TrustProduct, string> = {
  vloamclip: 'https://vloam.com',
  vloamdb: 'https://vloam.com/db',
};

function studioPrivacyPath(lang: TrustLang) {
  return lang === 'zh' ? 'https://vloam.com/zh/privacy/' : 'https://vloam.com/privacy/';
}

function privacyUrl(product: TrustProduct, lang: TrustLang) {
  if (product === 'vloamclip') {
    return `${SITE_URL[product].replace(/\/$/, '')}${localePath(lang, 'privacy/')}`;
  }
  // Db legal pages live on the studio host (not under /db/).
  return studioPrivacyPath(lang);
}

function pricingUrl(product: TrustProduct, lang: TrustLang) {
  const base = SITE_URL[product];
  if (product === 'vloamclip') {
    return `${base.replace(/\/$/, '')}${localePath(lang)}#pricing`;
  }
  return lang === 'zh' ? 'https://vloam.com/zh/db/#pricing' : 'https://vloam.com/db/#pricing';
}

function entityLine(lang: TrustLang): string {
  const o = TRUST_OPERATOR;
  if (lang === 'zh') {
    return o.entityType === 'company'
      ? `依据${o.country.zh}法律注册成立的公司，注册地址为${o.registeredAddress}。`
      : `依据${o.country.zh}法律经营的个人/个体经营者。`;
  }
  return o.entityType === 'company'
    ? `a company incorporated under the laws of ${o.country.en} with its registered address at ${o.registeredAddress}.`
    : `an individual / sole trader operating under the laws of ${o.country.en}.`;
}

function contactBlock(lang: TrustLang): string {
  const e = TRUST_OPERATOR.emails;
  if (lang === 'zh') {
    const lines = [
      `- 通用客服：${e.support}，或本站反馈表单`,
      `- 账单查询：${e.billing}`,
      `- 退款申请：${e.refunds}`,
      `- 法务与隐私：${e.legal} / ${e.privacy}`,
      `- 安全问题：${e.security}`,
    ];
    if (TRUST_OPERATOR.phone) lines.push(`- 电话：${TRUST_OPERATOR.phone}`);
    if (TRUST_OPERATOR.mailingAddress) lines.push(`- 通讯地址：${TRUST_OPERATOR.mailingAddress}`);
    return lines.join('\n');
  }
  const lines = [
    `- General support: ${e.support}, or the feedback form on this site`,
    `- Billing: ${e.billing}`,
    `- Refunds: ${e.refunds}`,
    `- Legal & privacy: ${e.legal} / ${e.privacy}`,
    `- Security: ${e.security}`,
  ];
  if (TRUST_OPERATOR.phone) lines.push(`- Phone: ${TRUST_OPERATOR.phone}`);
  if (TRUST_OPERATOR.mailingAddress) lines.push(`- Mailing address: ${TRUST_OPERATOR.mailingAddress}`);
  return lines.join('\n');
}

function privacy(product: TrustProduct, lang: TrustLang): TrustPageContent {
  const name = PRODUCT_NAME[product][lang];
  const desc = PRODUCT_DESC[product][lang];
  const o = TRUST_OPERATOR;
  const site = SITE_URL[product];

  if (lang === 'zh') {
    return {
      title: `${name} 隐私政策 — 数据处理、支付与用户权利说明页`,
      description: `${name}（${desc}）如何收集、使用与保护个人信息；支付由 Waffo Pancake 处理；含保留期限与数据权利。`,
      heading: '隐私政策',
      updated: UPDATED,
      sections: [
        {
          heading: '概述',
          body: `${o.legalName}（以下简称「我们」）尊重并保护您的隐私。本政策说明您在使用 ${name}（「服务」）时，我们如何收集、使用、存储和共享个人信息，以及您依法享有的权利。\n\n请在使用本服务前仔细阅读。使用本服务即表示您已阅读并同意本政策。重大变更将提前通知。`,
        },
        {
          heading: '1. 数据控制者',
          body: `本服务的数据控制者为：\n- 名称：${o.legalName}\n- 经营地：${o.country.zh}${o.entityType === 'company' ? `\n- 注册地址：${o.registeredAddress}` : ''}\n- 隐私联系邮箱：${o.emails.privacy}\n- 数据保护负责人（DPO）：暂未设立`,
        },
        {
          heading: '2. 我们收集的个人信息',
          body: `2.1 您主动提供的信息\n- 账户信息：邮箱、显示名称（如适用）、密码（加密存储）。\n- 支付信息：交易金额、支付状态、账单邮箱。我们不存储完整卡号——卡数据由支付处理方处理（见第 5 条）。\n- 沟通记录：通过反馈表单、邮件或工单提交的内容与联系方式。\n\n2.2 我们自动收集的信息\n- 设备与网络：IP 地址、设备型号、操作系统、浏览器类型、时区（主要来自官网访问）。\n- 使用行为：页面访问、下载点击、功能入口访问（官网）。\n- 日志数据：请求时间、错误与性能日志（官网与支持接口）。\n\n桌面客户端默认本地优先：连接信息、查询历史或剪贴记录保存在您的设备上，不会默认上传到我们的服务器。`,
        },
        {
          heading: '3. 我们如何使用您的个人信息',
          body: `| 使用目的 | 法律依据 |\n| --- | --- |\n| 提供和维护服务 | 合同履行 |\n| 计费与支付处理 | 合同履行 |\n| 客户支持 | 合同履行 / 合法利益 |\n| 服务通知（账单、安全、政策更新） | 合法利益 |\n| 安全与欺诈防控 | 合法利益 |\n| 产品优化与分析 | 合法利益 |\n| 法律合规 | 法律义务 |\n\n我们可能对数据进行汇总或去标识化处理，用于统计分析。此类数据无法识别至具体个人。`,
        },
        {
          heading: '4. Cookie 和追踪技术',
          body: `| 类型 | 用途 | 可关闭 |\n| --- | --- | --- |\n| 严格必要型 | 维持站点功能、安全 | 否 |\n| 功能型 | 语言偏好 | 是 |\n| 分析型 | 匿名访问统计、性能与安全 | 是 |\n| 营销型 | 目前不使用 | — |\n\n官网可能使用 Cloudflare 等基础设施的访问日志与安全功能（参见 Cloudflare 隐私政策）。您可通过浏览器设置限制非必要 Cookie。`,
        },
        {
          heading: '5. 个人信息的共享与披露',
          body: `我们不出售您的个人信息，包括适用法律（如 CCPA）所定义的「出售」行为。我们仅在以下情形共享您的信息：\n- 服务提供商：云计算、支付、客服、对象存储、CDN/安全等供应商，受保密义务约束。支付卡数据由我们符合 PCI-DSS 标准的支付处理方 Waffo Pancake 独家处理，不存储于我们的服务器上。\n- 法律与监管要求：依法律、法院命令或主管机关合法请求。\n- 商业交易：在合并、收购等情形下，提前通知并确保保护义务延续。\n- 经您同意：在获得您明确事先同意的前提下，用于其他目的。`,
        },
        {
          heading: '6. 数据安全措施',
          body: `- 传输加密：TLS / HTTPS。\n- 存储安全：密码等敏感数据加密或哈希处理。\n- 访问控制：最小权限原则。\n- 支付卡数据不经过我们的服务器。\n\n如发生影响您权益的安全事件，我们将在发现后 ${o.breachNoticeHours} 小时内依法通知您及相关监管机构（如适用）。请妥善保管账户凭据。`,
        },
        {
          heading: '7. 个人信息保留期限',
          body: `| 数据类型 | 保留期限 | 到期处理 |\n| --- | --- | --- |\n| 账户信息 | 有效期内；注销后 ${o.accountRetentionDays} 天 | 删除或匿名化 |\n| 交易记录 | 依法规，通常 ${o.transactionRetentionYears} 年 | 删除或存档 |\n| 客服/反馈记录 | ${o.feedbackRetentionYears} 年 | 安全删除 |\n| 安全审计日志 | ${o.securityLogRetentionMonths} 个月 | 安全删除 |\n| 本机应用数据 | 由您控制，保留在设备上 | 卸载或手动清除 |`,
        },
        {
          heading: '8. 您的数据权利',
          body: `如需行使以下权利，请联系 ${o.emails.privacy}，我们将在 ${o.rightsResponseDays} 个日历日内处理。\n\n| 权利 | 说明 |\n| --- | --- |\n| 知情权 | 了解我们收集及使用哪些数据 |\n| 访问权 | 获取您的个人信息副本 |\n| 更正权 | 纠正不准确或不完整的信息 |\n| 删除权 | 在特定条件下请求删除数据 |\n| 限制处理权 | 在特定情形下暂停数据处理 |\n| 数据可携带权 | 以机器可读格式获取您的数据 |\n| 反对权 | 反对基于合法利益或营销的处理 |\n| 撤回同意权 | 撤回基于同意的处理授权 |\n\n如认为我们未妥善处理，您有权向所在地数据保护机构投诉。`,
        },
        {
          heading: '9. 营销通信与退订',
          body: `未经您同意，我们不会发送营销推广信息。服务必要通知（账单、安全、政策更新）不受退订影响。若日后开通营销邮件，将提供一键退订。`,
        },
        {
          heading: '10. 跨境数据传输',
          body: `我们的官网、CDN、对象存储或支付处理方可能位于 ${o.country.zh}境外（例如通过 Cloudflare 或 Waffo Pancake 相关基础设施）。跨境传输时，我们通过合同与行业标准保障措施保护数据，并仅向具备适当保护水平的接收方传输。`,
        },
        {
          heading: '11. 未成年人保护',
          body: `本服务面向年满 ${o.minAge} 周岁及以上的用户。我们不会故意收集低于该年龄未成年人的信息。如您认为未成年人向我们提供了信息，请立即联系 ${o.emails.privacy}，我们将尽快删除。`,
        },
        {
          heading: '12. 第三方链接与服务',
          body: `本服务可能包含第三方链接（如下载对象存储、支付收银台）。本政策仅适用于我们直接收集的信息。我们不对第三方的数据实践负责，建议您在使用前查阅其政策。`,
        },
        {
          heading: '13. 本政策的变更',
          body: `如发生重大变更，我们将至少提前 ${o.privacyChangeNoticeDays} 天通过网站公告或您的注册邮箱通知您，并更新本页顶部的「最后更新」日期。生效日后继续使用即视为接受。`,
        },
        {
          heading: '14. 联系我们',
          body: `- 隐私联系邮箱：${o.emails.privacy}\n- 客户支持邮箱：${o.emails.support}\n- 名称：${o.legalName}\n- 网站：${site}\n- 也可使用本站反馈表单\n\n本隐私政策不构成法律意见。${o.legalName} · ${site}`,
        },
      ],
    };
  }

  return {
    title: `Privacy Policy — ${name} desktop app data & payments`,
    description: `How ${name} (${desc}) collects, uses, and protects personal data. Card payments are processed by Waffo Pancake; we do not store full card numbers.`,
    heading: 'Privacy Policy',
    updated: UPDATED,
    sections: [
      {
        heading: 'Overview',
        body: `${o.legalName} (“we”, “us”, or “our”) respects your privacy. This Policy explains how we collect, use, store, and share personal information when you use ${name} (the “Service”), and the rights you may have.\n\nPlease read this Policy before using the Service. By using the Service, you acknowledge this Policy. We will provide notice of material changes.`,
      },
      {
        heading: '1. Data controller',
        body: `The data controller for the Service is:\n- Name: ${o.legalName}\n- Country/region: ${o.country.en}${o.entityType === 'company' ? `\n- Registered address: ${o.registeredAddress}` : ''}\n- Privacy email: ${o.emails.privacy}\n- Data Protection Officer (DPO): Not appointed`,
      },
      {
        heading: '2. Personal information we collect',
        body: `2.1 Information you provide\n- Account details: email, display name (if any), password (stored hashed/encrypted).\n- Payment details: amount, status, billing email. We do not store full card numbers—card data is handled by our payment processor (see Section 5).\n- Communications: feedback-form submissions, emails, and support tickets.\n\n2.2 Information collected automatically\n- Device and network: IP address, device type, OS, browser, timezone (mainly from the website).\n- Usage: page views, download clicks, and site navigation.\n- Logs: request timing, error and performance logs (website and support APIs).\n\nThe desktop app is local-first by default: connection profiles, SQL history, or clipboard records stay on your device and are not uploaded to our servers by default.`,
      },
      {
        heading: '3. How we use personal information',
        body: `| Purpose | Legal basis |\n| --- | --- |\n| Provide and maintain the Service | Contract |\n| Billing and payment processing | Contract |\n| Customer support | Contract / legitimate interests |\n| Service notices (billing, security, policy updates) | Legitimate interests |\n| Security and fraud prevention | Legitimate interests |\n| Product improvement and analytics | Legitimate interests |\n| Legal compliance | Legal obligation |\n\nWe may aggregate or de-identify data for statistics. Such data cannot reasonably identify you.`,
      },
      {
        heading: '4. Cookies and tracking',
        body: `| Type | Purpose | Can disable |\n| --- | --- | --- |\n| Strictly necessary | Core site function, security | No |\n| Functional | Language preference | Yes |\n| Analytics | Anonymous traffic, performance, security | Yes |\n| Marketing | Not used today | — |\n\nThe website may use Cloudflare infrastructure logs and security features (see Cloudflare’s privacy policy). You can limit non-essential cookies in your browser.`,
      },
      {
        heading: '5. Sharing and disclosure',
        body: `We do not sell your personal information, including “sale” as defined under laws such as the CCPA. We share information only:\n- With service providers (cloud, payments, support, object storage, CDN/security) under confidentiality obligations. Card data is processed exclusively by our PCI-DSS compliant payment processor, Waffo Pancake, and is not stored on our servers.\n- When required by law, court order, or competent authority.\n- In a merger or acquisition, with notice and continued protections.\n- With your prior consent for other purposes.`,
      },
      {
        heading: '6. Security',
        body: `- Transport encryption: TLS / HTTPS.\n- Storage: passwords and similar secrets hashed or encrypted.\n- Access control: least privilege.\n- Card data never touches our servers.\n\nIf a security incident affecting your rights occurs, we will notify you and relevant authorities as required within ${o.breachNoticeHours} hours of discovery where applicable. Keep your credentials confidential.`,
      },
      {
        heading: '7. Retention',
        body: `| Data type | Retention | After expiry |\n| --- | --- | --- |\n| Account data | While active; ${o.accountRetentionDays} days after deletion | Delete or anonymize |\n| Transaction records | Typically ${o.transactionRetentionYears} years (legal/tax) | Delete or archive |\n| Support / feedback | ${o.feedbackRetentionYears} years | Secure deletion |\n| Security audit logs | ${o.securityLogRetentionMonths} months | Secure deletion |\n| On-device app data | Under your control | Uninstall or clear locally |`,
      },
      {
        heading: '8. Your rights',
        body: `To exercise the rights below, contact ${o.emails.privacy}. We aim to respond within ${o.rightsResponseDays} calendar days.\n\n| Right | Description |\n| --- | --- |\n| To be informed | Know what we collect and how we use it |\n| Access | Obtain a copy of your personal data |\n| Rectification | Correct inaccurate or incomplete data |\n| Erasure | Request deletion in certain cases |\n| Restriction | Pause processing in certain cases |\n| Portability | Receive data in a machine-readable format |\n| Objection | Object to legitimate-interest or marketing processing |\n| Withdraw consent | Withdraw consent-based processing |\n\nYou may also lodge a complaint with your local data protection authority.`,
      },
      {
        heading: '9. Marketing',
        body: `We do not send marketing messages without your consent. Essential service notices (billing, security, policy updates) are not marketing. If we add marketing email later, it will include an unsubscribe option.`,
      },
      {
        heading: '10. International transfers',
        body: `Our website, CDN, object storage, or payment processor may process data outside ${o.country.en} (for example via Cloudflare or Waffo Pancake infrastructure). Where we transfer data internationally, we use contractual and industry-standard safeguards and only transfer to recipients with appropriate protection.`,
      },
      {
        heading: '11. Children’s privacy',
        body: `The Service is intended for users aged ${o.minAge} or older. We do not knowingly collect information from children under that age. If you believe a minor provided information, contact ${o.emails.privacy} and we will delete it promptly.`,
      },
      {
        heading: '12. Third-party links',
        body: `The Service may link to third parties (download hosting, payment checkout). This Policy applies only to information we collect directly. We are not responsible for third-party practices; review their policies before use.`,
      },
      {
        heading: '13. Changes',
        body: `For material changes, we will give at least ${o.privacyChangeNoticeDays} days’ notice via site notice or your registered email, and update the “Last updated” date on this page. Continued use after the effective date constitutes acceptance.`,
      },
      {
        heading: '14. Contact',
        body: `- Privacy: ${o.emails.privacy}\n- Support: ${o.emails.support}\n- Name: ${o.legalName}\n- Website: ${site}\n- Or use the feedback form on this site\n\nThis Policy is not legal advice. ${o.legalName} · ${site}`,
      },
    ],
  };
}

function terms(product: TrustProduct, lang: TrustLang): TrustPageContent {
  const name = PRODUCT_NAME[product][lang];
  const core = PRODUCT_CORE[product][lang];
  const o = TRUST_OPERATOR;
  const site = SITE_URL[product];
  const privacy = privacyUrl(product, lang);
  const pricing = pricingUrl(product, lang);

  if (lang === 'zh') {
    return {
      title: `${name} 服务条款 — 一次性付费、退款与 Waffo 支付说明`,
      description: `${name} 服务条款说明试用与一次性付费解锁授权、退款与许可政策；支付卡由 Waffo Pancake 处理，卡片数据不存储于本站服务器。`,
      heading: '服务条款',
      updated: UPDATED,
      sections: [
        {
          heading: '1. 条款接受',
          body: `欢迎使用 ${o.legalName}（以下简称「${name}」「我们」或「本公司」）。${entityLine('zh')}本服务条款（「条款」）规范您对我们桌面软件及相关服务的访问和使用，该服务包括 ${core}，可通过 ${site} 访问（「服务」）。\n\n下载、试用、购买一次性解锁或以其他方式使用本服务，即表示您：（a）已年满 ${o.minAge} 周岁；（b）已阅读、理解并同意受本条款约束；（c）同意我们的隐私政策（${privacy}）；以及（d）有权代表自身或所属机构签署本协议。\n\n重要提示：如不同意本条款，请停止使用本服务。条款更新后继续使用即表示接受修订后的条款。`,
        },
        {
          heading: '2. 服务说明',
          body: `2.1 我们提供的服务\n${o.legalName} 提供 ${name}，让用户能够 ${core}。本服务为数字软件产品，含桌面客户端与配套官网能力。\n\n2.2 服务性质\n本服务为数字无形产品。付款确认后即时开通长期使用权限（一次性解锁）。由于数字服务的即时交付性质，退款适用特定限制，详见第 7 条。\n\n2.3 本地优先\n默认情况下，应用数据保存在您的设备上。我们不将您的数据库内容或剪贴板内容作为服务运营所需的默认上传数据。`,
        },
        {
          heading: '3. 账号与许可凭证',
          body: `3.1 购买与凭证\n完成一次性付费后，您将获得用于解锁软件的许可凭证或等价授权。购买或联系支持时，请提供准确的联系邮箱等信息。您有责任妥善保管许可凭证，并对以其完成的授权操作负责。\n\n3.2 安全\n- 发现未经授权使用，立即联系 ${o.emails.security}。\n- 不得将许可凭证共享、转售给任何第三方。\n- 请确保账单/联系邮箱持续有效。\n\n3.3 企业采购\n如代表公司或组织购买，您声明已获授权代表该实体签署本协议。`,
        },
        {
          heading: '4. 一次性付费方案',
          body: `我们提供登录后 15 天全功能试用，以及一次性付费 $5.99 解锁以获得长期使用权限（非自动续费订阅）。当前说明与支付入口请访问 ${pricing}。\n\n我们保留调整功能说明、标价或支付渠道的权利。凡通过 Waffo Pancake 收银台完成的一次性付费，适用本条款第 5–7 条。以结账页面展示的金额与支付方式为准。`,
        },
        {
          heading: '5. 计费与付款',
          body: `5.1 单次付款授权\n每次购买均为一次性交易，不自动续费、不产生后续周期性扣款。完成结账即表示您授权 ${o.legalName} 按结账时显示的金额向您的支付方式扣款一次。\n\n5.2 税费\n除非另有说明，所列价格均不含适用税费（包括增值税、GST、销售税等）。如适用法律要求，我们将代为收取并代缴相关税费。\n\n5.3 支付处理\n支付卡数据由符合 PCI-DSS 标准的支付处理商 Waffo Pancake 处理，不存储于我们的服务器上。`,
        },
        {
          heading: '6. 许可效力与账号终止',
          body: `6.1 许可效力\n一次性付费解锁在付款成功并完成授权后长期有效，除非本条款另有规定或您违反本条款导致终止。\n\n6.2 账号/许可终止\n如账户或许可被终止（因您或我方依本条款操作），未退款的已付费用处理见第 7 条。账户相关数据将在终止后保留 ${o.accountRetentionDays} 天，随后依据隐私政策删除。本机应用数据由您自行管理。`,
        },
        {
          heading: '7. 退款政策',
          body: `7.1 总体政策\n由于我们的数字服务具有即时交付的无形性质，一次性付费原则上不予退款，但以下情况除外。退款政策也会在结账页面同步展示。\n\n7.2 可退款情形\n- 购买后 ${o.refundWindowDays} 天内且许可尚未实质使用（例如未完成解锁激活，或以客服确认的未使用为准）：可申请全额退款。\n- 重复扣款：因计费错误导致重复扣款的，全额退款。\n- 法定权利：如适用法律赋予撤销权或退款权（如 EU/英国的十四天冷静期），这些权利予以保留；首次使用/激活后可能不再适用。\n\n7.3 如何申请退款\n退款申请请发送邮件至 ${o.emails.refunds}，并提供联系邮箱、交易 ID 及退款原因。我们将在 2 个工作日内确认，并在 5–10 个工作日内原路退款。\n\n7.4 不予退款项\n- 已实质使用的许可（第 7.2 条情形除外）。\n- 超过 ${o.refundWindowDays} 天提出的退款申请（法定权利除外）。\n- 因违反本条款或可接受使用政策而被关闭的许可/账户。`,
        },
        {
          heading: '8. 账单争议',
          body: `如您认为扣款存在错误，请先发邮至 ${o.emails.billing}，在向银行提起交易争议前与我们联系。我们承诺在 2 个工作日内回复，并在 5 个工作日内解决确认的计费错误。`,
        },
        {
          heading: '9. 知识产权与许可',
          body: `9.1 软件许可\n在遵守本条款的前提下，我们授予您有限、非独家、不可转让的许可，仅供个人或内部业务使用本软件。您不得逆向工程、破解、转售、出租或以其他方式规避授权机制，法律法规明示允许的除外。\n\n9.2 您的内容\n您通过本软件在本地处理的数据（如数据库内容、剪贴板内容）归您所有。我们不会在未经您明确同意的情况下，将其用于训练模型或无关目的。`,
        },
        {
          heading: '10. 可接受使用政策',
          body: `10.1 允许用途\n您只能将本服务用于符合本条款的合法用途，包括个人生产力与业务工作流。\n\n10.2 禁止用途\n您同意不使用本服务：\n- 从事非法、诽谤、骚扰或欺诈活动。\n- 制作恶意软件、钓鱼内容或网络攻击工具。\n- 侵犯任何第三方的知识产权或隐私权。\n- 绕过或干扰本服务的安全或授权功能。\n- 未经事先书面批准擅自转售或分包访问权。\n- 违反任何适用法律、法规或卡组规则。`,
        },
        {
          heading: '11. 数据、隐私与安全',
          body: `您对本服务的使用受我们隐私政策的约束，隐私政策发布于 ${privacy}。支付卡数据由我们符合 PCI-DSS 标准的支付处理商（Waffo Pancake）独家处理，不存储于我们的服务器上。若存在账户数据，取消或删除申请后保留 ${o.accountRetentionDays} 天，随后删除。`,
        },
        {
          heading: '12. 免责声明与责任限制',
          body: `12.1 免责声明\n本服务以「现状」和「如可用」的方式提供，不作任何明示或隐含的保证，包括适销性、特定用途适用性或不间断运行。\n\n12.2 责任限制\n在适用法律允许的最大范围内，${o.legalName} 不对任何间接、附带、后果性或惩罚性损害承担责任。我们的总责任以您在索赔事件发生前 ${o.liabilityLookbackMonths} 个月内向我们支付的金额为限。\n\n请在生产或敏感环境使用前自行备份并验证。`,
        },
        {
          heading: '13. 期限与终止',
          body: `本条款在您使用本服务期间持续有效。如您严重违反本条款、涉嫌欺诈行为或法律要求，我们可暂停或终止您的许可/账户。如我方因非您违约原因终止服务，将退还符合第 7 条的未使用已付费用。您可随时通过联系 ${o.emails.support} 申请删除账户相关数据。`,
        },
        {
          heading: '14. 适用法律与争议解决',
          body: `本条款受 ${o.country.zh} 法律管辖。提起正式程序前，请先发邮至 ${o.emails.legal} 尝试非正式解决。`,
        },
        {
          heading: '15. 通用条款',
          body: `我们可随时更新本条款。重大变更将在生效日前至少 ${o.changeNoticeDays} 天通过邮件或网站通知。继续使用即表示接受。如任何条款被认定无效，其余条款继续完全有效。本条款与隐私政策共同构成您与 ${o.legalName} 之间的完整协议。`,
        },
        {
          heading: '16. 联系方式',
          body: `如对本条款或计费有任何问题，请联系：\n${contactBlock('zh')}\n\n使用本服务或在结账时勾选「我同意」，即表示您已阅读并同意本条款。\n\n最后更新：${UPDATED} · ${o.legalName} · ${site}`,
        },
      ],
    };
  }

  return {
    title: `Terms of Service — ${name} one-time unlock & refunds`,
    description: `Terms for ${name}: one-time paid unlock, refund policy, and Waffo Pancake card processing. We do not store card numbers.`,
    heading: 'Terms of Service',
    updated: UPDATED,
    sections: [
      {
        heading: '1. Introduction & acceptance',
        body: `Welcome to ${o.legalName} (“${name}”, “we”, “us”, or “our”), ${entityLine('en')} These Terms of Service (“Terms”) govern your access to and use of our desktop software and related services, including the ability to ${core}, available at ${site} (the “Service”).\n\nBy downloading, trying, purchasing a one-time unlock, or otherwise using the Service, you confirm that you: (a) are at least ${o.minAge} years of age; (b) have read, understood, and agree to be bound by these Terms; (c) agree to our Privacy Policy (${privacy}); and (d) are authorized to enter into this agreement on behalf of yourself or any organization you represent.\n\nImportant: If you do not agree to these Terms, you may not use the Service. Continued use after any update constitutes acceptance of the revised Terms.`,
      },
      {
        heading: '2. Description of the Service',
        body: `2.1 What we provide\n${o.legalName} provides ${name}, enabling users to ${core}. The Service is digital software, including a desktop client and related website features.\n\n2.2 Nature of the Service\nThe Service is an intangible digital product. After payment confirmation, long-term access is granted via a one-time unlock. Because of immediate delivery, refunds are limited as described in Section 7.\n\n2.3 Local-first default\nBy default, application data stays on your device. We do not upload your database contents or clipboard contents as a default part of operating the Service.`,
      },
      {
        heading: '3. Accounts & license credentials',
        body: `3.1 Purchase and credentials\nAfter a successful one-time payment, you receive a license credential or equivalent authorization to unlock the software. Provide accurate contact details when purchasing or contacting support. You are responsible for safeguarding credentials and for authorizations made with them.\n\n3.2 Security\n- Contact ${o.emails.security} immediately if you suspect unauthorized use.\n- Do not share, resell, or transfer license credentials to third parties.\n- Keep your billing/contact email current.\n\n3.3 Organization purchases\nIf you purchase for an organization, you represent that you are authorized to bind that entity.`,
      },
      {
        heading: '4. One-time payment plans',
        body: `We offer a 15-day full-app trial after sign-in and a one-time $5.99 unlock for long-term use (not an auto-renewing subscription). Current details and payment options are available at ${pricing}.\n\nWe may update feature descriptions, list price, or payment channels. One-time purchases completed through Waffo Pancake checkout are governed by Sections 5–7. The amount and payment methods shown at checkout control.`,
      },
      {
        heading: '5. Billing & payment',
        body: `5.1 One-time charge authorization\nEach purchase is a single transaction. There is no auto-renewal and no recurring charge. Completing checkout authorizes ${o.legalName} to charge your payment method once for the amount shown at checkout.\n\n5.2 Taxes\nUnless stated otherwise, prices exclude applicable taxes (VAT, GST, sales tax, etc.). Where required by law, we will collect and remit taxes.\n\n5.3 Payment processing\nCard data is processed by our PCI-DSS compliant payment processor, Waffo Pancake, and is not stored on our servers.`,
      },
      {
        heading: '6. License term & termination',
        body: `6.1 License term\nA one-time unlock remains valid after successful payment and activation, unless ended under these Terms or for your breach.\n\n6.2 Termination\nIf a license or account is terminated (by you or by us under these Terms), refund treatment follows Section 7. Related account data is retained for ${o.accountRetentionDays} days after termination, then deleted per the Privacy Policy. On-device app data remains under your control.`,
      },
      {
        heading: '7. Refunds',
        body: `7.1 General policy\nBecause the Service is an immediately delivered intangible digital product, one-time fees are generally non-refundable except as below. This refund policy is also shown at checkout.\n\n7.2 Refundable cases\n- Within ${o.refundWindowDays} days of purchase if the license has not been substantially used (for example not activated, or unused as confirmed by support): full refund.\n- Duplicate charges caused by billing error: full refund.\n- Statutory rights (e.g. EU/UK 14-day cooling-off where applicable) are preserved; they may no longer apply after first use/activation.\n\n7.3 How to request a refund\nEmail ${o.emails.refunds} with your contact email, transaction ID, and reason. We will confirm within 2 business days and process eligible refunds within 5–10 business days to the original payment method.\n\n7.4 Non-refundable\n- Licenses that have been substantially used (except Section 7.2).\n- Requests made more than ${o.refundWindowDays} days after purchase (except statutory rights).\n- Licenses/accounts closed for Terms or acceptable-use violations.`,
      },
      {
        heading: '8. Billing disputes',
        body: `If you believe a charge is incorrect, email ${o.emails.billing} before filing a bank dispute. We will respond within 2 business days and resolve confirmed billing errors within 5 business days.`,
      },
      {
        heading: '9. Intellectual property & license',
        body: `9.1 Software license\nSubject to these Terms, we grant you a limited, non-exclusive, non-transferable license to use the software for personal or internal business purposes. You may not reverse-engineer, crack, resell, rent, or otherwise circumvent licensing except where mandatory law allows.\n\n9.2 Your content\nData you process locally with the software (such as database contents or clipboard contents) remains yours. We will not use it to train models or for unrelated purposes without your explicit consent.`,
      },
      {
        heading: '10. Acceptable use',
        body: `10.1 Permitted use\nUse the Service only for lawful purposes consistent with these Terms, including personal productivity and business workflows.\n\n10.2 Prohibited use\nYou agree not to use the Service to:\n- Engage in illegal, defamatory, harassing, or fraudulent activity.\n- Create malware, phishing content, or attack tools.\n- Infringe intellectual property or privacy rights.\n- Bypass or interfere with security or licensing controls.\n- Resell or sublicense access without prior written approval.\n- Violate applicable law, regulation, or card-network rules.`,
      },
      {
        heading: '11. Data, privacy & security',
        body: `Your use of the Service is subject to our Privacy Policy at ${privacy}. Card data is processed exclusively by our PCI-DSS compliant payment processor (Waffo Pancake) and is not stored on our servers. If account data exists, it is retained for ${o.accountRetentionDays} days after a deletion request, then deleted.`,
      },
      {
        heading: '12. Disclaimers & limitation of liability',
        body: `12.1 Disclaimer\nThe Service is provided “as is” and “as available,” without warranties of merchantability, fitness for a particular purpose, or uninterrupted operation.\n\n12.2 Limitation of liability\nTo the maximum extent permitted by law, ${o.legalName} is not liable for indirect, incidental, consequential, or punitive damages. Our total liability is limited to the amounts you paid us in the ${o.liabilityLookbackMonths} months before the claim.\n\nBack up and verify before relying on the software in production or with sensitive data.`,
      },
      {
        heading: '13. Term & termination',
        body: `These Terms apply while you use the Service. We may suspend or terminate licenses/accounts for material breach, suspected fraud, or legal requirements. If we terminate without your breach, we will refund unused paid amounts consistent with Section 7. You may request deletion of account-related data by contacting ${o.emails.support}.`,
      },
      {
        heading: '14. Governing law',
        body: `These Terms are governed by the laws of ${o.country.en}. Before formal proceedings, email ${o.emails.legal} to attempt informal resolution.`,
      },
      {
        heading: '15. General',
        body: `We may update these Terms. Material changes will be noticed at least ${o.changeNoticeDays} days before they take effect via email or the website. Continued use constitutes acceptance. If any provision is unenforceable, the rest remains in effect. These Terms and the Privacy Policy are the entire agreement between you and ${o.legalName}.`,
      },
      {
        heading: '16. Contact',
        body: `Questions about these Terms or billing:\n${contactBlock('en')}\n\nBy using the Service or checking “I agree” at checkout, you confirm you have read and agree to these Terms.\n\nLast updated: ${UPDATED} · ${o.legalName} · ${site}`,
      },
    ],
  };
}

function about(product: TrustProduct, lang: TrustLang): TrustPageContent {
  const name = PRODUCT_NAME[product][lang];
  if (lang === 'zh') {
    const blurb =
      product === 'vloamdb'
        ? '专注 MySQL 日常：连接、找表、写 SQL、看结果——不堆重型套件。'
        : '历史、常用与粘贴队列，轻量、本地、面向日常复制粘贴。';
    return {
      title: `关于 ${name} — 桌面客户端产品说明、下载与技术支持`,
      description: `${name} 是什么、支持 macOS / Windows 哪些平台、如何试用与付费，以及通过官网反馈表单获取技术支持。${blurb}`,
      heading: `关于 ${name}`,
      updated: UPDATED,
      sections: [
        { heading: '产品', body: `${name} 是 ${blurb}` },
        {
          heading: '平台',
          body: '提供 macOS（.dmg）与 Windows（.exe）安装包，见首页下载按钮。',
        },
        {
          heading: '定价',
          body:
            '登录后全功能试用 15 天；认可后一次性付费 $5.99 解锁长期使用（非订阅自动续费）。卡支付由 Waffo Pancake 处理；也可能提供其他地区支付方式。详情见服务条款与定价区。',
        },
      {
        heading: '支持与联系',
        body: `缺陷、功能建议与解锁问题：首页反馈表单，或邮件 ${TRUST_OPERATOR.emails.support}。也可访问「联系我们」页获取完整联系方式。`,
      },
    ],
  };
  }
  const blurb =
    product === 'vloamdb'
      ? 'focused on daily MySQL work—connect, find tables, write SQL, read results—without a heavyweight suite.'
      : 'history, favorites, and a paste queue—lightweight, local-first copy-paste for daily work.';
  return {
    title: `About ${name} — product, download, support`,
    description: `What ${name} is, supported platforms, trial and paid access, and how to get help via the site feedback form.`,
    heading: `About ${name}`,
    updated: UPDATED,
    sections: [
      { heading: 'Product', body: `${name} is ${blurb}` },
      {
        heading: 'Platforms',
        body: 'macOS (.dmg) and Windows (.exe) installers are linked from the homepage.',
      },
      {
        heading: 'Pricing',
        body:
          'Sign in for a 15-day full-app trial; then a one-time $5.99 unlock for long-term use (not an auto-renewing subscription). Card payments via Waffo Pancake; other regional options may appear on the site. See Terms and the pricing section.',
      },
      {
        heading: 'Support & contact',
        body: `Bugs, feature ideas, and unlock questions: use the homepage feedback form or email ${TRUST_OPERATOR.emails.support}. See the Contact page for the full contact details.`,
      },
    ],
  };
}

function contact(product: TrustProduct, lang: TrustLang): TrustPageContent {
  const name = PRODUCT_NAME[product][lang];
  const support = TRUST_OPERATOR.emails.support;
  const site = product === 'vloamclip' ? 'https://vloam.com/clip' : 'https://vloam.com/db';
  if (lang === 'zh') {
    return {
      title: `联系 ${name} — 客户端技术支持、一次性解锁与用户反馈`,
      description: `如何联系 ${name}：客服邮箱、官网反馈表单、试用与一次性解锁相关问题。本地优先剪贴板管理器，支持 macOS 与 Windows。`,
      heading: `联系 ${name}`,
      updated: UPDATED,
      sections: [
        {
          heading: '客服邮箱',
          body: `日常支持、解锁与账单问题请发邮件至 ${support}。请尽量附上系统版本（macOS / Windows）、应用版本号，以及问题复现步骤，便于我们更快处理。`,
        },
        {
          heading: '官网反馈表单',
          body: `也可在官网首页的「反馈」区域提交文字说明与联系方式。表单与邮箱共用同一支持通道，适合报告缺陷、功能建议或试用中的卡点。站点：${site}`,
        },
        {
          heading: '试用与付费',
          body: `登录后可全功能试用 15 天；认可后一次性付费 $5.99 解锁长期使用（非自动续费订阅）。结账时填写的邮箱即解锁账号，请使用同一邮箱登录客户端。结构化定价见 ${site}/pricing.md。`,
        },
        {
          heading: '隐私与条款',
          body: `隐私政策与服务条款说明我们如何处理账户与支付信息。剪贴板内容默认存于本机，不会上传到云端。如需账户相关数据删除，可邮件联系 ${support}。`,
        },
      ],
    };
  }
  return {
    title: `Contact ${name} — support, unlock, and feedback`,
    description: `How to contact ${name}: support email, site feedback form, trial and one-time unlock help. Local-first clipboard manager for macOS and Windows.`,
    heading: `Contact ${name}`,
    updated: UPDATED,
    sections: [
      {
        heading: 'Support email',
        body: `For day-to-day support, unlock, and billing questions, email ${support}. Include your OS (macOS or Windows), app version, and steps to reproduce when you can—that helps us respond faster.`,
      },
      {
        heading: 'Homepage feedback form',
        body: `You can also submit a short note and contact detail via the Feedback section on the homepage. The form and inbox share the same support channel for bugs, feature ideas, or trial friction. Site: ${site}`,
      },
      {
        heading: 'Trial and paid unlock',
        body: `Sign in for a 15-day full-app trial; then a one-time $5.99 unlock for long-term use (not an auto-renewing subscription). The email you enter at checkout is the unlocked account—sign in to the desktop app with the same address. Structured pricing: ${site}/pricing.md.`,
      },
      {
        heading: 'Privacy and terms',
        body: `Our Privacy Policy and Terms explain how we handle account and payment data. Clipboard content stays on your device by default and is not uploaded to a cloud sync service. To request deletion of account-related data, email ${support}.`,
      },
    ],
  };
}

const BUILDERS: Record<TrustSlug, (product: TrustProduct, lang: TrustLang) => TrustPageContent> = {
  privacy,
  terms,
  about,
  contact,
};

export function getTrustPage(
  product: TrustProduct,
  slug: TrustSlug,
  lang: Locale | TrustLang,
): TrustPageContent {
  if (product === 'vloamclip' && isEuLocale(lang)) {
    const pack = euTrustPages[lang];
    if (pack?.[slug]) return pack[slug];
  }
  return BUILDERS[slug](product, trustLang(lang));
}
