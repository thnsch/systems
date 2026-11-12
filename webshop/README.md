
### Prototype of a Webshop

I started my new position in system and network administration at the Municipality of Heppenheim at the end of 2007. The tourism department was running a webshop, but its contract with the provider was about to expire.

As a fun project in my free time, I built a webshop prototype that could have been easily integrated into the municipality’s website. It was based on a free template called ShopSuey, which I’ve included in this folder. I adjusted the look and feel to match the existing shop and added some features. In my opinion, the design still looks quite good, thanks to its simplicity.

One feature worth mentioning is the product-details panel, which faded in when opened. With today’s hardware, it just pops up - which is fine, too.

The site uses HTML, CSS, and old-school JavaScript. Since there was little interest in continuing with the webshop, it remained a prototype. For example, the order details were embedded in a generated HTML body, which was passed as a query parameter to the local email client via `window.location.href = "mailto:..."`. A CGI call to a Perl script using the server’s `sendmail` would have been the state-of-the-art solution at the time. An untested script can be found in the cgi-bin folder.

If you find something you like in the old article list, the nice people at the Tourist Information Office will be happy to check what’s available today. :)
