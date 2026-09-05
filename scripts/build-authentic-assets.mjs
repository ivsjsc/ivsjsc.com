import fs from "fs";
import { optimize } from "svgo";
import sharp from "sharp";

async function run() {
  console.log("1. Fetching authoritative IVS Academy logo...");
  const resp = await fetch("https://ivsacademy.edu.vn/images/logo/logo.svg");
  if (!resp.ok) {
    throw new Error(`Failed to fetch academy logo: ${resp.status} ${resp.statusText}`);
  }
  const rawSvg = await resp.text();
  console.log(`Fetched raw SVG (${rawSvg.length} bytes). Optimizing with SVGO...`);

  const svgoResult = optimize(rawSvg, {
    multipass: true,
    floatPrecision: 2,
    plugins: [
      {
        name: "preset-default",
        params: {
          overrides: {
            removeViewBox: false,
          },
        },
      },
    ],
  });

  const minSvg = svgoResult.data;
  console.log(`Minified SVG size: ${minSvg.length} bytes.`);

  // Extract interior paths
  const innerPaths = minSvg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");

  // Ensure output directories exist
  fs.mkdirSync("public/logos", { recursive: true });
  fs.mkdirSync("public/ecosystem", { recursive: true });

  // 1. ivs-mark.svg (authentic compact mark)
  const ivsMarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 928 820" width="928" height="820" role="img" aria-labelledby="ivsMarkTitle">
  <title id="ivsMarkTitle">IVS</title>
  ${innerPaths}
</svg>`;
  fs.writeFileSync("public/logos/ivs-mark.svg", ivsMarkSvg);
  console.log("Wrote public/logos/ivs-mark.svg");

  // 2. favicon.svg
  const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 928 820" width="928" height="820">
  ${innerPaths}
</svg>`;
  fs.writeFileSync("public/favicon.svg", faviconSvg);
  console.log("Wrote public/favicon.svg");

  // 3. ivs-jsc.svg (corporate horizontal lockup with authentic mark)
  const ivsJscSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 48" width="280" height="48" fill="none" role="img" aria-labelledby="ivsJscTitle ivsJscDesc">
  <title id="ivsJscTitle">IVS JSC</title>
  <desc id="ivsJscDesc">IVS JSC corporate logo — Education, Technology, Digital Innovation</desc>
  <svg x="0" y="2" width="48" height="44" viewBox="0 0 928 820">
    ${innerPaths}
  </svg>
  <text x="56" y="28" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="700" font-size="20" letter-spacing="0.04em" fill="#07111F">IVS JSC</text>
  <line x1="148" y1="12" x2="148" y2="36" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="158" y="22" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="500" font-size="8.5" letter-spacing="0.12em" fill="#64748B">EDUCATION · TECHNOLOGY</text>
  <text x="158" y="34" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="600" font-size="8.5" letter-spacing="0.12em" fill="#07111F">DIGITAL INNOVATION</text>
</svg>`;
  fs.writeFileSync("public/logos/ivs-jsc.svg", ivsJscSvg);
  console.log("Wrote public/logos/ivs-jsc.svg");

  // 4. ivs-academy.svg (authentic IVS Academy lockup)
  const ivsAcademySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 48" width="280" height="48" fill="none" role="img" aria-labelledby="academyTitle academyDesc">
  <title id="academyTitle">IVS Academy</title>
  <desc id="academyDesc">IVS Academy — Khối giáo dục thực chiến</desc>
  <svg x="0" y="2" width="48" height="44" viewBox="0 0 928 820">
    ${innerPaths}
  </svg>
  <text x="56" y="28" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="700" font-size="19" letter-spacing="0.02em" fill="#07111F">IVS Academy</text>
  <line x1="182" y1="12" x2="182" y2="36" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="192" y="22" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="600" font-size="8.5" letter-spacing="0.12em" fill="#0D9488">EDUCATION</text>
  <text x="192" y="34" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="500" font-size="8.5" letter-spacing="0.08em" fill="#64748B">PRACTICAL</text>
</svg>`;
  fs.writeFileSync("public/logos/ivs-academy.svg", ivsAcademySvg);
  console.log("Wrote public/logos/ivs-academy.svg");

  // 5. ivs-tech.svg (authentic IVS Tech lockup)
  const ivsTechSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 48" width="280" height="48" fill="none" role="img" aria-labelledby="techTitle techDesc">
  <title id="techTitle">IVS Tech</title>
  <desc id="techDesc">IVS Tech — Khối giải pháp công nghệ</desc>
  <svg x="0" y="2" width="48" height="44" viewBox="0 0 928 820">
    ${innerPaths}
  </svg>
  <text x="56" y="28" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="700" font-size="19" letter-spacing="0.02em" fill="#07111F">IVS Tech</text>
  <line x1="152" y1="12" x2="152" y2="36" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="162" y="22" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="600" font-size="8.5" letter-spacing="0.12em" fill="#2563EB">TECHNOLOGY</text>
  <text x="162" y="34" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="500" font-size="8.5" letter-spacing="0.08em" fill="#64748B">SOLUTIONS</text>
</svg>`;
  fs.writeFileSync("public/logos/ivs-tech.svg", ivsTechSvg);
  console.log("Wrote public/logos/ivs-tech.svg");

  // 6. Generate favicon-32x32.png and apple-touch-icon.png
  await sharp(Buffer.from(faviconSvg))
    .resize(32, 32)
    .png()
    .toFile("public/favicon-32x32.png");
  console.log("Wrote public/favicon-32x32.png");

  await sharp(Buffer.from(faviconSvg))
    .resize(180, 180)
    .png()
    .toFile("public/apple-touch-icon.png");
  console.log("Wrote public/apple-touch-icon.png");

  // 7. Fetch & optimize ivs-tech.png -> ivs-tech.webp
  console.log("Fetching ivstech.store/ivs-tech.png...");
  const techResp = await fetch("https://ivstech.store/ivs-tech.png");
  if (techResp.ok) {
    const techBuf = Buffer.from(await techResp.arrayBuffer());
    await sharp(techBuf)
      .resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .webp({ quality: 90, effort: 6 })
      .toFile("public/logos/ivs-tech.webp");
    console.log("Wrote public/logos/ivs-tech.webp");
  }

  // 8. Fetch & optimize ecosystem products from ivstech if available
  console.log("Fetching ecosystem assets...");
  try {
    const ccResp = await fetch("https://ivstech.store/logo-centercare.png");
    if (ccResp.ok) {
      const ccBuf = Buffer.from(await ccResp.arrayBuffer());
      await sharp(ccBuf)
        .resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .webp({ quality: 90, effort: 6 })
        .toFile("public/ecosystem/centercare.webp");
      console.log("Wrote public/ecosystem/centercare.webp");
    }
  } catch (e) {
    console.warn("Could not fetch centercare:", e.message);
  }

  try {
    const qrResp = await fetch("https://ivstech.store/qrverified.png");
    if (qrResp.ok) {
      const qrBuf = Buffer.from(await qrResp.arrayBuffer());
      await sharp(qrBuf)
        .resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .webp({ quality: 90, effort: 6 })
        .toFile("public/ecosystem/qrverified.webp");
      console.log("Wrote public/ecosystem/qrverified.webp");
    }
  } catch (e) {
    console.warn("Could not fetch qrverified:", e.message);
  }

  console.log("All authentic brand assets built successfully!");
}

run().catch(console.error);
