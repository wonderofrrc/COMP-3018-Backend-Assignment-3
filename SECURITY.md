# Security Configuration

This document explains the custom Helmet.js settings used by the Event Registration API.

## Helmet.js Configuration

### Configuration Applied

```ts
return helmet({
    contentSecurityPolicy: false,
    hidePoweredBy: true,
    noSniff: true,
    ieNoOpen: true,
    hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true,
    },
    frameguard: {
        action: "deny",
    },
    referrerPolicy: {
        policy: "no-referrer",
    },
});
```

### Justification

1. contentSecurityPolicy: false - This API returns JSON and also serves Swagger UI. Helmet's default CSP blocks inline scripts that Swagger UI needs. CSP is mainly for HTML pages, so it is turned off for this API.

2. hidePoweredBy: true - Removes the X-Powered-By header so responses do not advertise that the server uses Express.

3. noSniff: true - Sets X-Content-Type-Options to nosniff so browsers do not guess a different content type than the one the API sends.

4. ieNoOpen: true - Sets X-Download-Options to noopen for older Internet Explorer download handling.

5. hsts maxAge 31536000, includeSubDomains true, preload true - Sets Strict-Transport-Security so browsers that reach the API over HTTPS keep using HTTPS for one year, including subdomains. Preload marks the app as ready for the HSTS preload list.

6. frameguard action deny - Sets X-Frame-Options to DENY so the API responses cannot be embedded in an iframe. That helps stop clickjacking.

7. referrerPolicy no-referrer - Avoids sending Referer information to other sites when links are followed from API related pages.

8. X-XSS-Protection - Helmet sets this header to 0 by default. The old browser XSS filter is turned off on purpose because it is outdated and can cause its own problems.

### Sources

1. Helmet.js Documentation - https://helmetjs.github.io/
2. OWASP Secure Headers Project - https://owasp.org/www-project-secure-headers/
3. MDN Strict-Transport-Security - https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security
4. MDN X-Content-Type-Options - https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options
