# راهنمای اتصال عامل هوش مصنوعی به ArvanCloud

این سند برای پروژه Space Hopper است. دو اتصال را با هم اشتباه نگیرید:

1. **MCP مدیریت زیرساخت**: به ابزار هوش مصنوعیِ توسعه‌دهنده اجازه می‌دهد منابع حساب ArvanCloud را مدیریت کند.
2. **اتصال runtime بازی**: سرور بازی برای استفاده از DBaaS، AIaaS یا Edge باید جداگانه با API/SDK و متغیرهای محیطی خودش پیاده‌سازی شود. نصب MCP به‌تنهایی این قابلیت‌ها را به بازی اضافه نمی‌کند.

## اطلاعات پروژه

- GitHub repository: `afbazar/space-hopperspace-hopper`
- Default branch: `main`
- ArvanCloud hosted MCP: `https://mcp.arvancloud.ir`

## پیش‌نیاز احراز هویت

در پنل ArvanCloud یک Machine User بسازید و فقط مجوزهای لازم را به آن بدهید. برای مرحله نخست، مجوزهای خواندن/مشاهده را ترجیح دهید. کلید Machine User را در Git، فایل‌های tracked، کد مرورگر یا logها قرار ندهید.

نام متغیر محیطی پیشنهادی:
`ARVANCLOUD_API_KEY`

قالب هدر رسمی:
`Arvancloud-Api-Key: apikey <MACHINE-USER-UUID>`

## ثبت MCP در کلاینت عامل

MCP در تنظیمات محلی کلاینت هوش مصنوعی ثبت می‌شود، نه در GitHub Actions و نه در کد مرورگر بازی.

### Claude Code

```bash
claude mcp add arvancloud --transport http --url https://mcp.arvancloud.ir --header "Arvancloud-Api-Key=apikey ${ARVANCLOUD_API_KEY}"
```

### Codex

```bash
codex mcp add arvancloud --url https://mcp.arvancloud.ir --header "Arvancloud-Api-Key=apikey ${ARVANCLOUD_API_KEY}"
```

### Cursor

در `.cursor/mcp.json`، زیر کلید `mcpServers` این ورودی را اضافه کنید و تنظیمات موجود را حفظ کنید:

```json
{
  "mcpServers": {
    "arvancloud": {
      "url": "https://mcp.arvancloud.ir",
      "headers": {
        "Arvancloud-Api-Key": "apikey <MACHINE-USER-UUID>"
      }
    }
  }
}
```

پس از تنظیم، کلاینت را reload/restart کنید و ابتدا فقط عملیات read-only را آزمایش کنید. نام toolsetها را از مستندات رسمی بررسی کنید.

## نصب مهارت‌های رسمی

```bash
npx -y skills add https://git.arvancloud.ir/arvancloud/skills.git --skill '*' --yes --global
```

این فرمان باید در محیطی اجرا شود که خود کلاینت عامل روی آن نصب است.

## AIaaS و محصولات هوش مصنوعی آروان

در صورت استفاده از AI Canvas یا Hola، این محصولات endpoint و token جداگانه دارند. توکن Machine User را به‌جای توکن این محصولات استفاده نکنید.

## منابع رسمی

- دستورالعمل Agent Setup: https://docs.arvancloud.ir/agent-setup/prompt.md
- راهنمای MCP: https://docs.arvancloud.ir/fa/developer-tools/mcp/
- Machine User: https://docs.arvancloud.ir/fa/accounts/iam/machine-user/
- مهارت‌های رسمی: https://git.arvancloud.ir/arvancloud/skills

## محدودیت اجرایی

این سند و الگوی پیکربندی، MCP را فعال یا احراز هویت نمی‌کنند. برای اتصال واقعی باید کلاینت عامل روی یک محیط اجرایی موجود باشد و Machine User key به‌صورت امن در همان محیط تنظیم شود. هیچ کلیدی نباید در این مخزن قرار گیرد.
