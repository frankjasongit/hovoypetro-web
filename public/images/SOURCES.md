# Partner Asset Provenance

The client identified Shandong Amgain Magnesium Technology Co., Ltd. as a
cooperating supplier and authorized use of its website materials on
2026-07-27.

Source site: `http://www.amgain.com.cn/`

| Local asset | Source |
| --- | --- |
| `partner-dissolvable-bridge-plug.jpg` | `/uploads/images/20240302/56ce223b68378e79a8c03f6b1eaee1df.jpg`, product page `/kerongxingzhipin/697.html` |
| `partner-all-metal-dissolvable-plug.jpg` | `/uploads/images/20240302/7a0ede2325e0e548b3fc8934b5365ac6.jpg`, product page `/kerongxingzhipin/558.html` |
| `src/assets/partner-cnc-workshop.jpg` | Client-provided partner workshop photograph, supplied 2026-07-27 |
| `src/assets/partner-machining-center.jpg` | Client-provided partner machining-center photograph, supplied 2026-07-27 |
| `partner-magnesium-billets.jpg` | `/uploads/images/20240125/8bfcb9531f621ed1679b5dff19756d6b.jpg`, capability page `/index.php/yejinnengli.html` |

`dissolvable-plug-hero.jpg` is a background and lighting edit based on the
authorized `partner-dissolvable-bridge-plug.jpg` source image. The original
product photograph remains available on the product page.

The two workshop images are imported through the Vite asset pipeline so each
deployment receives a content-hashed URL and cannot reuse an older edge-cached
image with the same path.

## Generated Corrosion Coupon Visuals

The following technical catalog visuals were generated for the site on
2026-07-27. They illustrate product forms and quality-control context rather
than documenting a specific delivered batch.

| Local asset | Purpose |
| --- | --- |
| `src/assets/corrosion-coupon-family.jpg` | Corrosion coupon type family hero |
| `src/assets/corrosion-coupon-quality.jpg` | Preparation, inspection, and packaging detail |
