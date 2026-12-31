<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
  version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>XML Sitemap — Praveen Lakshan Perera | Software Engineer</title>
        <style>
          body {
            margin: 0;
            padding: 40px 20px;
            font-family: Inter, system-ui, -apple-system, sans-serif;
            background: #030712;
            color: #e2e8f0;
          }
          .wrap {
            max-width: 960px;
            margin: 0 auto;
            background: #081024;
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 24px;
            padding: 32px;
            box-shadow: 0 28px 90px rgba(0, 0, 0, 0.55);
          }
          .eyebrow {
            color: #f2cf63;
            font-size: 12px;
            font-weight: 800;
            letter-spacing: 0.16em;
            text-transform: uppercase;
          }
          h1 {
            margin: 10px 0 8px;
            font-size: 28px;
            color: #ffffff;
          }
          p {
            margin: 0 0 24px;
            color: #94a3b8;
            font-size: 14px;
            line-height: 1.6;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 12px;
          }
          th, td {
            text-align: left;
            padding: 14px 12px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            font-size: 13px;
          }
          th {
            color: #f2cf63;
            text-transform: uppercase;
            font-size: 11px;
            letter-spacing: 0.12em;
          }
          a {
            color: #60a5fa;
            text-decoration: none;
            font-weight: 600;
          }
          a:hover {
            text-decoration: underline;
          }
          .images {
            margin-top: 24px;
          }
          .img-row {
            padding: 12px 14px;
            border-radius: 14px;
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(255, 255, 255, 0.08);
            margin-bottom: 10px;
          }
          .img-title {
            font-weight: 700;
            color: #ffffff;
            font-size: 13px;
          }
          .img-cap {
            color: #94a3b8;
            font-size: 12px;
            margin-top: 4px;
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="eyebrow">XML Sitemap</div>
          <h1>Praveen Lakshan Perera | Software Engineer</h1>
          <p>
            Search engine sitemap for <strong>praveen-lakshan-perera.github.io</strong> — indexed URLs and visual assets for Google, Bing, and AI discovery crawlers.
          </p>

          <table>
            <thead>
              <tr>
                <th>URL</th>
                <th>Last Modified</th>
                <th>Change Freq</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td>
                    <a href="{sitemap:loc}">
                      <xsl:value-of select="sitemap:loc" />
                    </a>
                  </td>
                  <td><xsl:value-of select="sitemap:lastmod" /></td>
                  <td><xsl:value-of select="sitemap:changefreq" /></td>
                  <td><xsl:value-of select="sitemap:priority" /></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>

          <div class="images">
            <div class="eyebrow" style="margin-bottom: 12px;">Indexed Images</div>
            <xsl:for-each select="sitemap:urlset/sitemap:url/image:image">
              <div class="img-row">
                <div class="img-title"><xsl:value-of select="image:title" /></div>
                <div class="img-cap"><xsl:value-of select="image:caption" /></div>
                <div class="img-cap">
                  <a href="{image:loc}"><xsl:value-of select="image:loc" /></a>
                </div>
              </div>
            </xsl:for-each>
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
