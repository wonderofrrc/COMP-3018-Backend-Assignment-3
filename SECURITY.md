# Security Configuration

This document explains the custom Helmet.js and CORS settings used by the Event Registration API.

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

## CORS Configuration

### Configuration Applied

```ts
return {
    origin: allowedOrigins,
    credentials: false,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    maxAge: 86400,
};
```

`allowedOrigins` comes from the `ALLOWED_ORIGINS` environment variable (a comma separated list).

### Justification

1. origin from ALLOWED_ORIGINS - Only browser requests from listed front end URLs get Access-Control-Allow-Origin. Unknown origins are not reflected back, so a random website cannot read API responses in the browser.

2. credentials: false - This API does not use cookies for authentication. Keeping credentials false avoids encouraging credentialed cross origin requests that are not needed.

3. methods GET, POST, PUT, DELETE, OPTIONS - Matches the Event Registration routes. Extra methods are not advertised in preflight responses.

4. allowedHeaders Content-Type and Authorization - Browsers may send these on API calls. Limiting the list reduces what a cross origin page can include in a preflight approved request.

5. maxAge 86400 - Browsers can cache the preflight result for one day. That means fewer OPTIONS requests for the same origin and method.

6. Not using origin "*" - Allowing every origin would let any website call this API from a user's browser. An explicit allow list is safer for a student or production style API.

### Sources

1. MDN CORS - https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
2. OWASP HTML5 Security Cheat Sheet (Cross Origin Resource Sharing) - https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html
3. Express cors package documentation - https://expressjs.com/en/resources/middleware/cors.html
