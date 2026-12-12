# Security Policy

## Supported Versions
The `main` branch of **EduLearn** receives active security and dependency updates.

## Reporting a Vulnerability
If you discover a security vulnerability (such as XSS, broken authentication, exposed secrets, or API bypass), **please do not open a public GitHub issue**.

Instead:
1. Use GitHub's **Private Vulnerability Reporting** ("Report a vulnerability" under the **Security** tab), or
2. Contact the maintainer (**Tanishq Agrawal**, `@tanishqagrawal-dev`) directly with steps to reproduce.

## Contributor Security Rules
- Never commit `.env` files, API keys, database URLs, or JWT secrets.
- Always use `backend/.env.example` with placeholder values for new environment variables.
- All user-generated inputs must be validated and sanitized before rendering or saving.
