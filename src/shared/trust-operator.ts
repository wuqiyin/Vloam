/** Operator identity shared by trust pages and EU i18n packs. */
export const TRUST_OPERATOR = {
  /** 'individual' = sole trader (name only); 'company' = legal entity + registered address */
  entityType: 'individual' as 'individual' | 'company',
  /** Real legal name: personal name or full company name */
  legalName: '吴启银',
  registeredAddress: '',
  country: { en: "People's Republic of China", zh: '中华人民共和国' },
  /** Prefer one monitored inbox for all roles — QQ (@qq.com) is OK if you actually read it */
  emails: {
    support: 'silverwq@qq.com',
    billing: 'silverwq@qq.com',
    refunds: 'silverwq@qq.com',
    privacy: 'silverwq@qq.com',
    legal: 'silverwq@qq.com',
    security: 'silverwq@qq.com',
  },
  phone: '',
  mailingAddress: '',
  minAge: 18,
  accountRetentionDays: 90,
  changeNoticeDays: 14,
  privacyChangeNoticeDays: 15,
  rightsResponseDays: 30,
  breachNoticeHours: 72,
  /** One-time purchase: full refund window if license unused */
  refundWindowDays: 7,
  liabilityLookbackMonths: 12,
  feedbackRetentionYears: 2,
  transactionRetentionYears: 7,
  securityLogRetentionMonths: 12,
} as const;
